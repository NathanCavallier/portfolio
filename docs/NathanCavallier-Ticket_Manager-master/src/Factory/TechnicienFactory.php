<?php

namespace App\Factory;

use App\Entity\Technicien;
use App\Repository\TechnichienRepository;
use Zenstruck\Foundry\ModelFactory;
use Zenstruck\Foundry\Proxy;
use Zenstruck\Foundry\RepositoryProxy;

/**
 * @extends ModelFactory<Technicien>
 *
 * @method static Technicien|Proxy create(array|callable $attributes = [])
 * @method static Technicien|Proxy createOne(array $attributes = [])
 * @method static Technicien|Proxy find(object|array|mixed $criteria)
 * @method static Technicien|Proxy findOrCreate(array $attributes)
 * @method static Technicien|Proxy first(string $sortedField = 'id')
 * @method static Technicien|Proxy last(string $sortedField = 'id')
 * @method static Technicien|Proxy random(array $attributes = [])
 * @method static Technicien|Proxy randomOrCreate(array $attributes = [])
 * @method static TechnicienRepository|RepositoryProxy repository()
 * @method static Technicien[]|Proxy[] all()
 * @method static Technicien[]|Proxy[] createMany(int $number, array|callable $attributes = [])
 * @method static Technicien[]|Proxy[] createSequence(iterable|callable $sequence)
 * @method static Technicien[]|Proxy[] findBy(array $attributes)
 * @method static Technicien[]|Proxy[] randomRange(int $min, int $max, array $attributes = [])
 * @method static Technicien[]|Proxy[] randomSet(int $number, array $attributes = [])
 */
final class TechnicienFactory extends ModelFactory
{
    /**
     * @see https://symfony.com/bundles/ZenstruckFoundryBundle/current/index.html#factories-as-services
     *
     * @todo inject services if required
     */
    public function __construct()
    {
        parent::__construct();
    }

    /**
     * @see https://symfony.com/bundles/ZenstruckFoundryBundle/current/index.html#model-factories
     *
     * @todo add your default values here
     */
    protected function getDefaults(): array
    {
        return [
            'nom' => self::faker()->lastname(50),
            'prenom' => self::faker()->firstname(50),
        ];
    }

    /**
     * @see https://symfony.com/bundles/ZenstruckFoundryBundle/current/index.html#initialization
     */
    protected function initialize(): self
    {
        return $this
            // ->afterInstantiate(function(Technicien $Technicien): void {})
        ;
    }

    protected static function getClass(): string
    {
        return Technicien::class;
    }
}
