<?php

namespace App\Entity;

use App\Repository\TicketRepository;
use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

use Doctrine\ORM\Mapping\HasLifecycleCallbacks;
use Doctrine\ORM\Mapping\PrePersist;
use Symfony\UX\Turbo\Attribute\Broadcast;

#[HasLifecycleCallbacks]
#[ORM\Entity(repositoryClass: TicketRepository::class)]
#[Broadcast]
class Ticket
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column(length: 50)]
    private ?string $category = null;

    #[ORM\Column(length: 255)]
    private ?string $priorite = null;

    #[ORM\Column(length: 255)]
    private ?string $etat = "En attente";

    #[ORM\Column(type: Types::TEXT)]
    private ?string $text = null;

    #[ORM\Column(type: Types::BINARY, nullable: true)]
    private $joindre_fichier = null;

    #[ORM\Column(type:'datetime')]
    private \DateTime $createdAt;

    #[ORM\ManyToOne(inversedBy: 'tickets')]
    #[ORM\JoinColumn(nullable: false)]
    private Client $client;

    #[ORM\ManyToOne(inversedBy: 'tickets')]
    #[ORM\JoinColumn(nullable: true, onDelete: 'SET NULL')]
    private ?Technicien $technicien;

    #[PrePersist]
    public function prePersistCall() {
        $this->createdAt = new \DateTime('now');
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getCategory(): ?string
    {
        return $this->category;
    }

    public function setCategory(string $category): self
    {
        $this->category = $category;

        return $this;
    }

    public function getpriorite(): ?string
    {
        return $this->priorite;
    }

    public function setpriorite(string $priorite): self
    {
        $this->priorite = $priorite;

        return $this;
    }

    public function getText(): ?string
    {
        return $this->text;
    }

    public function setText(string $text): self
    {
        if (strlen($text) > 50) {
            // Si oui, tronque le texte à 50 caractères
            $text = substr($text, 0, 50);
        }

        $this->text = $text;

        return $this;
    }

    public function getJoindreFichier()
    {
        return $this->joindre_fichier;
    }

    public function setJoindreFichier($joindre_fichier): self
    {
        $this->joindre_fichier = $joindre_fichier;

        return $this;
    }

    public function getClient(): ?Client
    {
        return $this->client;
    }

    public function setClient(?Client $client): self
    {
        $this->client = $client;

        return $this;
    }

    public function getTechnicien(): ?Technicien
    {
        return $this->technicien;
    }

    public function setTechnicien(?Technicien $technicien): self
    {
        $this->technicien = $technicien;

        return $this;
    }

    public function getEtat(): ?string
    {
        return $this->etat;
    }

    public function setEtat(string $etat): self
    {
        $this->etat = $etat;

        return $this;
    }

    public function getCreatedAt(): ?\DateTime
    {
        return $this->createdAt;
    }

    public function setCreatedAt(\DateTime $createdAt): self
    {
        $this->createdAt = $createdAt;

        return $this;
    }

    /**
     * @ORM\PrePersist
     */
    public function prePersist(): void
    {
        $this->createdAt = new \DateTime();
    }

    // public function getClient2(): ?User
    // {
    //     return $this->client2;
    // }

    // public function setClient2(?User $client2): static
    // {
    //     $this->client2 = $client2;

    //     return $this;
    // }
}
