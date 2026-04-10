<?php

namespace App\Controller\Admin;

use App\Entity\Technicien;
use App\Entity\Ticket; 
use EasyCorp\Bundle\EasyAdminBundle\Config\Crud;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\IntegerField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;

use Symfony\Component\HttpFoundation\Response;

class TechnicienCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return Technicien::class;
    }

    public function configureFields(string $pageName): iterable
    {
        return [
            TextField::new('nom'),
            TextField::new('prenom'),
            // Ajouter un champ de statistiques personnalisé pour les tickets de ce technicien
            IntegerField::new('ticketCount', 'Nombre de Tickets')->onlyOnDetail()->formatValue(function ($value, $entity) {
                // Compter les tickets attribués à ce technicien
                $count = $this->getDoctrine()->getRepository(Ticket::class)->countTicketsByTechnicien($entity);
                return $count;
            }),
        ];
    }
    public function configureCrud(Crud $crud): Crud
    {
        return $crud
            ->setDefaultSort(['id' => 'ASC'])
            ->setEntityPermission('ROLE_ADMIN');
    }
    
}
