<?php

namespace App\DataFixtures;

use App\Factory\TechnicienFactory;
use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use App\Factory\ClientFactory;
use App\Factory\TicketFactory;
use App\Factory\UserFactory;


class AppFixtures extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        // $product = new Product();
        // $manager->persist($product);
        ClientFactory::createMany(10);
        TechnicienFactory::createMany(10);
        TicketFactory::createMany(10);
        UserFactory::createMany(1);
        $manager->flush();
    }
}
