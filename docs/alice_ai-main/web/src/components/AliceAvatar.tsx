// src/components/AliceAvatar.tsx
"use client";

import { Container } from 'pixi.js';
import React, { useEffect, useRef, useState, useCallback } from 'react';
import { Application as PixiApplication } from 'pixi.js';
import { Ticker } from '@pixi/ticker'; // Importer le Ticker depuis @pixi/ticker pour compatibilité Live2D
import { Live2DModel, MotionPreloadStrategy } from 'pixi-live2d-display/cubism4';
import styles from '../styles/AliceAvatar.module.css';
import { EMOTION_TABLE, Emotion } from '../utils/emotion';
// Enregistrement du ticker partagé dès le chargement du module
if (typeof window !== 'undefined') {
  try { Live2DModel.registerTicker(Ticker as any); } catch { try { Live2DModel.registerTicker((Ticker as any).shared); } catch { /* noop */ } }
}
// Appliquer le polyfill TÔT
if (typeof window !== 'undefined') { // Exécuter uniquement côté client
    if (!Container.prototype.updateLocalTransform) {
    const DEBUG = process.env.NEXT_PUBLIC_DEBUG_LOGS === 'true';
    if (DEBUG) console.log("Polyfill: Tentative d'application de updateLocalTransform.");
        if (typeof Container.prototype.updateTransform === 'function') {
            // Tenter de copier le descripteur de propriété pour être plus fidèle
            const descriptor = Object.getOwnPropertyDescriptor(Container.prototype, "updateTransform");
            if (descriptor) {
                Object.defineProperty(Container.prototype, "updateLocalTransform", descriptor);
                if (DEBUG) console.log("Polyfill: updateLocalTransform aliasé via descripteur.");
            } else {
                // Fallback si getOwnPropertyDescriptor échoue (peu probable pour une méthode de prototype)
                Container.prototype.updateLocalTransform = function () {
                    // Appelle updateTransform avec des arguments par défaut si nécessaire
                    // @ts-ignore
                    return Container.prototype.updateTransform.call(this, {});
                };
                if (DEBUG) console.log("Polyfill: updateLocalTransform aliasé via wrapper.");
            }
        } else {
            if (DEBUG) console.warn("Polyfill: updateTransform non trouvé. no-op.");
            Container.prototype.updateLocalTransform = function() { /* no-op */ };
        }
    }
}


// Interface pour aider TypeScript à comprendre la forme de coreModel
interface ICubismCoreModel {
    setParameterValueById: (parameterId: string, value: number, weight?: number) => void;
    getParameterValueById?: (parameterId: string) => number; // Optionnel, mais utile pour le debug
    getParameterIds?: () => string[]; // Optionnel, mais utile pour le debug
    // Ajoutez d'autres méthodes du SDK Core si vous en avez besoin
}

interface AliceAvatarProps {
    modelPath: string;
    width?: number;
    height?: number;
    isSpeaking?: boolean;
    mouthShapeOverride?: { form: number; open: number } | null; // Contrôle externe optionnel
    emotion?: Emotion | null; // emotion courante (happy, sad, etc.)
}

const MOUTH_PARAMS = {
    form: "ParamMouthForm",
    open: "ParamMouthOpenY",
};

const MOUTH_SHAPES = {
    silence: { form: 0.0, open: 0.0 },
    a: { form: 1.0, open: 1.0 },
    i: { form: 1.0, open: 0.4 },
    u: { form: -1.0, open: 0.4 },
    e: { form: 1.0, open: 0.7 },
    o: { form: -1.0, open: 1.0 },
};
const SPEAKING_ANIM_SEQUENCE = [MOUTH_SHAPES.a, MOUTH_SHAPES.i, MOUTH_SHAPES.o, MOUTH_SHAPES.e, MOUTH_SHAPES.u];

// Pour certaines versions de pixi-live2d-display, le ticker doit être enregistré manuellement.
// Testez avec et sans cette ligne si vous avez des problèmes d'animation.
// Normalement, avec les versions récentes, ce n'est plus nécessaire.
// if (typeof window !== 'undefined') { // Exécuter uniquement côté client
//     Live2DModel.registerTicker(Ticker.shared);
// }

const AliceAvatar: React.FC<AliceAvatarProps> = ({
    modelPath,
    width = 300,
    height = 450,
    isSpeaking = false,
    mouthShapeOverride = null,
    emotion = null,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const pixiAppRef = useRef<PixiApplication | null>(null);
    const modelRef = useRef<Live2DModel | null>(null);
    const [isModelLoaded, setIsModelLoaded] = useState(false);
    const speakingIntervalRef = useRef<NodeJS.Timeout | null>(null);
    const currentMouthShapeIndexRef = useRef(0);
    const lastEmotionRef = useRef<Emotion | null>(null);
    const emotionTimeoutRef = useRef<NodeJS.Timeout | null>(null);
    const mouthBiasRef = useRef<{ form: number; open: number }>({ form: 0, open: 0 });

    const activeMotionPriorityRef = useRef<number>(0);
    const applyEmotion = useCallback((emo: Emotion) => {
        if (!modelRef.current || !emo) return;
        try {
            const mapping = EMOTION_TABLE[emo];
            if (mapping?.expression) {
                // @ts-ignore
                modelRef.current.expression(mapping.expression);
            } else {
                // @ts-ignore
                modelRef.current.expression && modelRef.current.expression();
            }
            if (mapping?.motion) {
                const { group, name, priority = 1 } = mapping.motion;
                if (priority >= activeMotionPriorityRef.current) {
                    // @ts-ignore
                    modelRef.current.motion && modelRef.current.motion(group, name, priority);
                    activeMotionPriorityRef.current = priority;
                }
            }
            const bias = mapping?.mouthBias || { form: 0, open: 0 };
            mouthBiasRef.current = { form: bias.form ?? 0, open: bias.open ?? 0 };
        } catch (e) {
            console.warn('Impossible d\'appliquer émotion', emo, e);
        }
    }, []);

    const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
    const setMouthShape = useCallback((shape: { form: number; open: number }) => {
    const DEBUG = process.env.NEXT_PUBLIC_DEBUG_LOGS === 'true';
    if (DEBUG) console.log("setMouthShape:", shape);
        if (modelRef.current?.internalModel?.coreModel) {
            const coreModel = modelRef.current.internalModel.coreModel as ICubismCoreModel;
            if (DEBUG) console.log("coreModel trouvé pour setMouthShape");

            if (typeof coreModel.setParameterValueById === 'function') {
                if (DEBUG) console.log("setParameterValueById existe");
                try {
                    // Appliquer biais émotion
                    const biasedForm = clamp(shape.form + mouthBiasRef.current.form, -1, 1);
                    const biasedOpen = clamp(shape.open + mouthBiasRef.current.open, 0, 1);
                    coreModel.setParameterValueById(MOUTH_PARAMS.form, biasedForm);
                    coreModel.setParameterValueById(MOUTH_PARAMS.open, biasedOpen);
                    if (DEBUG) console.log("Params bouche:", MOUTH_PARAMS.form, shape.form, MOUTH_PARAMS.open, shape.open);
                } catch (e) { 
                    if (DEBUG) console.error("Erreur set paramètres bouche:", e);
                    if (DEBUG) console.log("Params disponibles coreModel");
                    if (coreModel.getParameterIds) {
                        const availableParams = coreModel.getParameterIds();
                        console.log("Paramètres disponibles dans coreModel:", availableParams);
                    }
                    console.log("Assurez-vous que les noms des paramètres correspondent exactement à ceux du modèle."); // Log 7
                 }
            } else { 
                if (DEBUG) console.error("setParameterValueById absent sur coreModel");
                if (DEBUG) console.log("coreModel:", coreModel);
                if (coreModel.getParameterIds) {
                    const availableParams = coreModel.getParameterIds();
                    console.log("Paramètres disponibles dans coreModel:", availableParams); // Log 10
                }
             }
        } else {
            console.log("coreModel non trouvé dans setMouthShape"); // Log 5
        }
    }, []); // Dépendances vides car MOUTH_PARAMS est constant

    useEffect(() => {
        let isMounted = true;

        (async () => { 
            if (!canvasRef.current) {
                console.log("AliceAvatar: Canvas ref non disponible, sortie de useEffect.");
                return;
            }

            // Nettoyage de l'instance précédente
            if (pixiAppRef.current) {
                console.log("AliceAvatar: Destruction de l'instance Pixi précédente.");
                pixiAppRef.current.destroy(true, { children: true, texture: true });
                pixiAppRef.current = null; // Important de réinitialiser la ref
                modelRef.current = null;
                setIsModelLoaded(false); // S'assurer que l'état de chargement est réinitialisé
            }

            console.log("AliceAvatar: Initialisation de PixiApplication...");
            let app = new PixiApplication(); // Créer l'instance
            await app.init({ // Initialiser avec les options
                view: canvasRef.current,
                width,
                height,
                backgroundAlpha: 0,
                autoStart: true,
                //resolution: window.devicePixelRatio || 1, // Utiliser la résolution de l'appareil
                //autoDensity: true, // Optionnel, mais peut aider avec la densité de pixels
            });
            pixiAppRef.current = app;
            console.log("AliceAvatar: PixiApplication initialisée.");

            if (typeof window !== 'undefined') { // Assurer l'exécution côté client
                try {
                    // @ts-ignore // Pour ignorer l'erreur de type si la signature de registerTicker est délicate
                    Live2DModel.registerTicker(app.ticker); // Passer la CLASSE Ticker
                    console.log("AliceAvatar: Ticker enregistré avec la CLASSE Ticker.");
                } catch (e) {
                    console.error("Erreur lors de l'enregistrement du Ticker (classe):", e);
                }
            }

            console.log(`AliceAvatar: Tentative de chargement du modèle depuis: ${modelPath}`);
            return Live2DModel.from(modelPath, { motionPreload: MotionPreloadStrategy.ALL })
                    .then(model => {
                        if (!isMounted || !pixiAppRef.current || !canvasRef.current) {
                            console.log("AliceAvatar: Application Pixi ou Canvas non disponible après chargement modèle, destruction du modèle.");
                            model?.destroy();
                            return;
                        }
                        modelRef.current = model;
                        pixiAppRef.current.stage.addChild(model as unknown as Container);
                        console.log("AliceAvatar: Modèle Live2D ajouté à la scène Pixi.");

                        console.log("Model transform:", {
                            x: model.x, y: model.y,
                            scaleX: model.scale.x, scaleY: model.scale.y,
                            anchorX: model.anchor.x, anchorY: model.anchor.y,
                            width: model.width, height: model.height, // Dimensions après échelle
                            visible: model.visible, alpha: model.alpha,
                            worldAlpha: model.worldAlpha
                        });

                        const modelWidth = model.width;
                        const modelHeight = model.height;

                        model.x = width / 2;
                        model.y = height;
                        const scale = Math.min(width / modelWidth, height / modelHeight) * 0.95;
                        model.scale.set(scale);
                        model.anchor.set(0.5, 1);

                        console.log("AliceAvatar: Modèle Live2D chargé et ajouté à la scène.", { modelWidth, modelHeight, scale });

                        // Optionnel : log des paramètres pour vérifier les noms
                        // console.log("Paramètres disponibles:", model.internalModel.coreModel.getParameterIds());

                        // @ts-expect-error: typings du plugin live2d parfois incomplètes pour 'on'
                        model.on('hit', (hitAreaNames: string[]) => {
                            console.log("Hit sur:", hitAreaNames);
                            if (hitAreaNames.includes('Head')) model.expression();
                            if (hitAreaNames.includes('Body')) {
                                const tapPriority = 3; // supérieur aux motions émotion (1 ou 2)
                                // @ts-ignore
                                if (activeMotionPriorityRef.current <= tapPriority && model.motion) {
                                    model.motion('TapBody', undefined, tapPriority);
                                    activeMotionPriorityRef.current = tapPriority;
                                    // reset priorité après courte durée pour permettre ré-application émotion
                                    setTimeout(() => { activeMotionPriorityRef.current = 0; }, 1500);
                                }
                            }
                        });

                        setIsModelLoaded(true);
                        console.log("AliceAvatar: isModelLoaded -> true");
                    }).catch(err => {
                        console.error("AliceAvatar: Erreur de chargement du modèle Live2D:", err);
                        setIsModelLoaded(false); // S'assurer de mettre à false en cas d'erreur
                    });
        })();

        return () => {
            isMounted = false;
            console.log("AliceAvatar: Nettoyage useEffect principal.");
            if (speakingIntervalRef.current) clearInterval(speakingIntervalRef.current);
            if (pixiAppRef.current && canvasRef.current) {
                pixiAppRef.current.destroy(true, { children: true, texture: true });
            }
            pixiAppRef.current = null;
            modelRef.current = null;
            setIsModelLoaded(false);
        };
    }, [modelPath, width, height]); // Dépendances principales pour recréer l'avatar

    // Effet pour appliquer émotion avec cooldown / reset après 4s vers neutre si non parole
    useEffect(() => {
        if (!isModelLoaded || !emotion || emotion === lastEmotionRef.current) return;
        applyEmotion(emotion);
        lastEmotionRef.current = emotion;
        if (emotionTimeoutRef.current) clearTimeout(emotionTimeoutRef.current);
        emotionTimeoutRef.current = setTimeout(() => {
            if (!modelRef.current) return;
            try {
                if (!isSpeaking) {
                    applyEmotion('neutral');
                    lastEmotionRef.current = 'neutral';
                }
            } catch {}
        }, 4000);
        return () => {
            if (emotionTimeoutRef.current) clearTimeout(emotionTimeoutRef.current);
        };
    }, [emotion, applyEmotion, isModelLoaded, isSpeaking]);

    useEffect(() => {
        // Application directe d'un override (prio sur l'animation cyclique)
        if (mouthShapeOverride) {
            setMouthShape(mouthShapeOverride);
            return; // Ne pas démarrer l'animation auto si override fourni
        }
        if (speakingIntervalRef.current) {
            clearInterval(speakingIntervalRef.current);
            speakingIntervalRef.current = null;
        }

        if (isSpeaking && isModelLoaded && modelRef.current) {
            console.log("AliceAvatar: isSpeaking -> true, démarrage de l'animation de la bouche.");
            currentMouthShapeIndexRef.current = 0;
            speakingIntervalRef.current = setInterval(() => {
                const nextShape = SPEAKING_ANIM_SEQUENCE[currentMouthShapeIndexRef.current];
                setMouthShape(nextShape);
                currentMouthShapeIndexRef.current = (currentMouthShapeIndexRef.current + 1) % SPEAKING_ANIM_SEQUENCE.length;
            }, 150);
        } else if (!isSpeaking && isModelLoaded && modelRef.current) {
            console.log("AliceAvatar: isSpeaking -> false, arrêt de l'animation de la bouche.");
            setMouthShape(MOUTH_SHAPES.silence);
        }

        return () => {
            if (speakingIntervalRef.current) {
                clearInterval(speakingIntervalRef.current);
                speakingIntervalRef.current = null;
            }
        };
    }, [isSpeaking, isModelLoaded, setMouthShape, mouthShapeOverride]);

    // console.log("AliceAvatar Rendu:", { isModelLoaded, width, height });
    return (
        <div className={styles.wrapper}>
            {!isModelLoaded && <p className={styles.loading}>Chargement d'Alice...</p>}
            <canvas ref={canvasRef} className={`${styles.canvas} ${isModelLoaded ? styles.visible : styles.hidden}`} />
         </div>
    );
};

export default AliceAvatar;