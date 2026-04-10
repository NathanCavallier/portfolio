<?php

namespace App\DataFixtures;

use Doctrine\Bundle\FixturesBundle\Fixture;
use Doctrine\Persistence\ObjectManager;
use App\Entity\User;
;

class Admin extends Fixture
{
    public function load(ObjectManager $manager): void
    {
        $admin = new User();

        $admin->setUsername("admin");
        $admin->setPassword('$2y$10$fQ6yeuo74jvQ03VxvhwBZuVVmKhG9To80Tjhoe9ybOpLuOO9vxbPm');
        $admin->setRoles(["ROLE_ADMIN"]);

        $manager->persist($admin);
        $manager->flush();
    }
}
