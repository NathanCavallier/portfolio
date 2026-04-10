import os
import json
from pathlib import Path
from transformers import AutoModelForSequenceClassification, AutoTokenizer, GPT2LMHeadModel, GPT2Tokenizer

BASE_PATH = Path("alice/models")

# Dictionnaire de l’arborescence et noms des modèles à utiliser
model_structure = {
    "nlp/intent_classifier": {
        "name": "distilbert-base-uncased"
    },
    "creativity/poetry": {
        "name": "gpt2"
    },
    "vision/object_detection": {
        "name": "ultralytics/yolov5"
    },
    "vision/ocr": {
        "name": "easyocr"
    },
    "speech/asr": {
        "name": "openai/whisper-tiny"
    },
    "speech/tts": {
        "name": "tts_models/en/ljspeech/tacotron2-DDC"
    },
    "dev_helpers/codegen": {
        "name": "Salesforce/codegen-350M-mono"
    }
}

# Créer les dossiers et télécharger les modèles
model_paths = {}

for relative_path, model_info in model_structure.items():
    full_path = BASE_PATH / relative_path
    os.makedirs(full_path, exist_ok=True)

    name = model_info["name"]
    print(f"Préparation du modèle : {name}")

    if "distilbert" in name:
        tokenizer = AutoTokenizer.from_pretrained(name)
        model = AutoModelForSequenceClassification.from_pretrained(name)
        tokenizer.save_pretrained(full_path)
        model.save_pretrained(full_path)

    elif "gpt2" in name:
        tokenizer = GPT2Tokenizer.from_pretrained(name)
        model = GPT2LMHeadModel.from_pretrained(name)
        tokenizer.save_pretrained(full_path)
        model.save_pretrained(full_path)

    elif "codegen" in name:
        tokenizer = AutoTokenizer.from_pretrained(name)
        model = AutoModelForSequenceClassification.from_pretrained(name)
        tokenizer.save_pretrained(full_path)
        model.save_pretrained(full_path)

    elif "whisper" in name:
        # openai-whisper gère le téléchargement automatiquement
        model_paths[relative_path] = "whisper.load_model('tiny')"

    elif "easyocr" in name:
        model_paths[relative_path] = "easyocr.Reader(['fr', 'en'])"

    elif "yolov5" in name:
        model_paths[relative_path] = "torch.hub.load('ultralytics/yolov5', 'yolov5s', pretrained=True)"

    elif "tts_models" in name:
        model_paths[relative_path] = f"TTS(model_name='{name}')"

    # Pour les modèles enregistrés localement :
    if relative_path not in model_paths:
        model_paths[relative_path] = str(full_path)

# Générer model_paths.json
model_path_file = BASE_PATH.parent / "model_paths.json"
with open(model_path_file, "w") as f:
    json.dump(model_paths, f, indent=4)

print("\n✔️ Tous les modèles ont été préparés et enregistrés dans model_paths.json")
