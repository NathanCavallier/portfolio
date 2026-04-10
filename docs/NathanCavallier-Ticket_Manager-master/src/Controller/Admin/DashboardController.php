<?php

namespace App\Controller\Admin;

use App\Repository\TechnicienRepository;
use EasyCorp\Bundle\EasyAdminBundle\Config\Dashboard;
use EasyCorp\Bundle\EasyAdminBundle\Config\MenuItem;
use EasyCorp\Bundle\EasyAdminBundle\Controller\AbstractDashboardController;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use EasyCorp\Bundle\EasyAdminBundle\Config\Assets;
use EasyCorp\Bundle\EasyAdminBundle\Config\UserMenu;
use Symfony\Component\Security\Core\User\UserInterface;
use App\Entity\Client;
use App\Entity\Ticket;
use App\Entity\Technicien;
use App\Entity\User;
use App\Repository\TicketRepository;

class DashboardController extends AbstractDashboardController
{
    public function __construct(private readonly TicketRepository $ticketRepository,
                                private readonly TechnicienRepository $technicienRepository,
    )
    {}

    #[Route('/dashboard', name: 'dashboard')]
    public function index(): Response
    {
        $enAttenteCount = $this->ticketRepository->countTicketsByStatus('En attente');
        $enCoursCount = $this->ticketRepository->countTicketsByStatus('En cours');
        $fermeCount = $this->ticketRepository->countTicketsByStatus('Ferme');

    // Récupérer les statistiques des tickets par technicien
    $ticketsByTechnicien = $this->technicienRepository->countTicketsByTechnicien();

    // Passer les données à la vue Twig
    return $this->render('admin/ticket/dashboard.html.twig', [
        'enAttenteCount' => $enAttenteCount,
        'enCoursCount' => $enCoursCount,
        'fermeCount' => $fermeCount,
        'ticketsByTechnicien' => $ticketsByTechnicien,
    ]);
}

    public function configureDashboard(): Dashboard
    {
        return Dashboard::new()
            ->setTitle('Mewo Asi Demo');
    }

    public function configureUserMenu(UserInterface $user): UserMenu
    {
        return parent::configureUserMenu($user)
            ->setName($user->getUserIdentifier())
            ->setGravatarEmail($user->getEmail())
            ->displayUserAvatar(true);
    }

    public function configureAssets(): Assets
    {
        return Assets::new()->addCssFile('build/css/admin.css');
    }

    public function configureMenuItems(): iterable
    {
        yield MenuItem::linkToDashboard('Dashboard', 'fa fa-home');
        yield MenuItem::linkToCrud('Technicien', 'fas fa-list', Technicien::class);
        yield MenuItem::linkToCrud('Ticket', 'fas fa-list', Ticket::class);
        yield MenuItem::linkToCrud('Client', 'fas fa-list', Client::class);
        yield MenuItem::linkToCrud('User', 'fas fa-list', User::class);
    }
}
