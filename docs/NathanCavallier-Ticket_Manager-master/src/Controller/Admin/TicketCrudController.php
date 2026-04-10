<?php

namespace App\Controller\Admin;

use App\Entity\Ticket;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractCrudController;
use EasyCorp\Bundle\EasyAdminBundle\Field\AssociationField;
use EasyCorp\Bundle\EasyAdminBundle\Field\ChoiceField;
use EasyCorp\Bundle\EasyAdminBundle\Field\DateTimeField;
use EasyCorp\Bundle\EasyAdminBundle\Field\TextField;
use EasyCorp\Bundle\EasyAdminBundle\Config\Crud;

class TicketCrudController extends AbstractCrudController
{
    public static function getEntityFqcn(): string
    {
        return Ticket::class;
    }

    public function configureCrud(Crud $crud): Crud
    {
        return $crud
            ->addFormTheme('@EasyAdmin/crud/form_theme.html.twig')
            ->setEntityLabelInSingular('Ticket')
            ->setEntityLabelInPlural('Tickets')
            ->setSearchFields(['id', 'category', 'priorite', 'text', 'client.nom', 'technicien.nom', 'etat'])
            ->setDefaultSort(['id' => 'DESC'])
            ->setEntityPermission('ROLE_ADMIN');
    }

    public function configureFields(string $pageName): iterable
    {
        $fields = [
            TextField::new('category'),
            ChoiceField::new('priorite')->setChoices(['Faible' => 'Faible', 'Moyenne' => 'Moyenne', 'Élevée' => 'Élevée', 'Urgente' => 'Urgente'])
            ->setTemplatePath('bundles/EasyAdminBundle/custom_priority_column.html.twig'),

            TextField::new('text'),
            AssociationField::new('client'),
            AssociationField::new('technicien'),
            DateTimeField::new('createdAt')->hideOnForm(),
        ];

        if ($pageName === Crud::PAGE_EDIT || $pageName === Crud::PAGE_INDEX) {
            $fields[] = ChoiceField::new('etat')->setChoices(['En attente' => 'En attente', 'En cours' => 'En cours', 'Ferme' => 'Ferme']);
        }

        $etatField = $fields[array_search('etat', array_column($fields, 'fieldName'))] ?? null;
        if ($etatField !== null) {
            $fields[] = $etatField;
        }

        return $fields;
    }

    public function createEntity(string $entityFqcn): Ticket
    { 
        $ticket = new Ticket();
        
        $ticket->setCreatedAt(new \DateTime());

        return $ticket;
    }
}
