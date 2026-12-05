import { Component, inject, OnDestroy } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Meta, Title } from '@angular/platform-browser';
import { MaskeService } from '../../core/services/maske.service';
import { SchemaService } from '../../core/services/schema.service';
import { CanonicalService } from '../../core/services/canonical.service';
import { SocialMetaService } from '../../core/services/social-meta.service';

@Component({
  selector: 'app-metalne',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './metalne.component.html',
  styleUrl: './metalne.component.scss'
})
export class MetalneComponent implements OnDestroy {
  readonly phoneHref = 'tel:+381659775995';
  readonly phoneDisplay = '065 977 5995';
  private readonly maskeService = inject(MaskeService);
  readonly modeli = this.maskeService.getAll().map(maska => ({
    naziv: maska.naziv.replace('Maska za radijator – ', ''),
    slika: maska.slike[0],
    cena: this.maskeService.formatCena(maska.cena)
  }));
  prikazaniModel = this.modeli[0];

  readonly pitanja = [
    { pitanje: 'Kako maska propušta toplotu?', odgovor: 'Otvori na masci omogućavaju strujanje vazduha oko radijatora. Pri izradi ostavljamo prostor za protok toplog vazduha.' },
    { pitanje: 'Kako se čisti plastificirani lim?', odgovor: 'Površinu prebrišite vlažnom krpom. Za uporne mrlje koristite blagi deterdžent, a abrazivna sredstva izbegavajte kako biste sačuvali završni sloj.' },
    { pitanje: 'Da li je metalna maska pogodna za kupatilo?', odgovor: 'Jeste. Čelični lim ne upija vlagu kao iverica ili MDF, a plastifikacija štiti njegovu površinu. Zato je pogodan i za kupatila i kuhinje.' }
  ];

  private schema = inject(SchemaService);
  private canonical = inject(CanonicalService);
  private social = inject(SocialMetaService);

  constructor(private meta: Meta, private title: Title) {
    const seoTitle = 'Metalne maske za radijatore – plastificirani lim, CNC izrada po meri';
    const description = 'Metalne maske za radijatore od plastificiranog lima – trajne, otporne na vlagu, lako se čiste. CNC izrada po meri, bela i antracit boja. Dostava Srbija.';
    const url = 'https://maskezaradijatore.rs/metalne-maske-za-radijatore';

    this.title.setTitle(seoTitle);
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ name: 'robots', content: 'index, follow' });
    this.canonical.set(url);
    this.social.set({ title: seoTitle, description, url });

    this.schema.inject('metalne-breadcrumb', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Početna', item: 'https://maskezaradijatore.rs/' },
        { '@type': 'ListItem', position: 2, name: 'Metalne maske za radijatore', item: 'https://maskezaradijatore.rs/metalne-maske-za-radijatore' }
      ]
    });

    this.schema.inject('metalne-faq', {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: this.pitanja.map(({ pitanje, odgovor }) => ({
        '@type': 'Question',
        name: pitanje,
        acceptedAnswer: { '@type': 'Answer', text: odgovor }
      }))
    });
  }

  ngOnDestroy(): void {
    this.schema.remove('metalne-breadcrumb');
    this.schema.remove('metalne-faq');
  }
}
