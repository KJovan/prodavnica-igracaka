import { Injectable } from '@angular/core';
import { Igracka, Recenzija } from '../modeli/igracka.model';
import { KriterijumiPretrage } from '../modeli/pretraga.model';

@Injectable({ providedIn: 'root' })
export class IgrackeService {

  private igracke: Igracka[] = [
    {
      id: 1, naziv: 'LEGO Creator Exotic Parrot', opis: 'Sastavi divnog afričkog papagaja koji sedi na grani drveta okružen šarenim cvećem - podesi mu krila i repić kao da će poleteti! Ili plavo-žutu ribu, koja pliva morem! Ili fantastičnu žabicu koja pomera svoje batačiće!', 
      tip: 'kocke', uzrast: '7+ godina', ciljnaGrupa: 'svi', datumProizvodnje: '2023-03-15', cena: 2699, slika: 'assets/igracke/legoparrot.jpg',
      recenzije: [ { id: 1, korisnikIme: 'Marija Petrovic', ocena: 5, komentar: 'Dete je odusevljeno! Preporucujem svima.', datum: '2024-01-10' }, { id: 2, korisnikIme: 'Nikola Trkulja', ocena: 4, komentar: 'Bas vam je sladak ovaj  papazgajcic', datum: '2024-02-05' } ]
    },
    {
      id: 2, naziv: 'BEATRIKS POTER - Gde Je Zec Petar Slikovnica', opis: 'Gde je zec Petar? je slikovnica skrivalica sa pesmicama i dodacima za podizanje koji kriju junake čudesnog sveta Beatriks Poter. Podstiče veselu potragu za zecom Petrom kroz interaktivnu igru žmurki. Deca se u društvu omiljenih likova igraju, zabavljaju, kreću kroz rimovane pitalice i pomažu mama Zečici da pronađe nestaška u plavom kaputiću.', 
      tip: 'slikovnice', uzrast: '0-3 godine', ciljnaGrupa: 'svi', datumProizvodnje: '2024-06-20', cena: 899, slika: 'assets/igracke/zecpetar.jpg',
      recenzije: [ { id: 3, korisnikIme: 'Ana Marovic', ocena: 5, komentar: 'Preslatka slikovnica. Moja deca prosto uzivaju u njoj. Kulturo eve ih', datum: '2024-01-20' } ]
    },
    {
      id: 3, naziv: 'BATMAN Akciona Figura', opis: 'Figura predstavlja superheroja u njegovom kostimu koji se sastoji od tamnogcrnog odela,dugim plaštom i prepoznatljivim logom šišmiša na grudima. Uključuje masku sa šiljastim ušima i oštrim izrazom lica. Njegova pojava zrači snagom i misterioznošću,a često prikazan u dinamičnoj pozi. Visina figure je 30cm.',
       tip: 'figure', uzrast: '6-12 godina', ciljnaGrupa: 'decak', datumProizvodnje: '2023-09-01', cena: 2099, slika: 'assets/igracke/batman.jpg',
      recenzije: [ { id: 4, korisnikIme: 'Petar Jevtic', ocena: 4, komentar: 'Sin je odusevljen, ne vadi figuricu iz ruku.', datum: '2024-03-12' }, { id: 5, korisnikIme: 'Jovan Dimitrijveic', ocena: 3, komentar: 'Dobra je figurica ali nas deca gadjaju sa njom. Kazu vidi tata leti Betmen', datum: '2024-03-20' } ]
    },
    {
      id: 4, naziv: 'BARBIE Pop Star', opis: 'Proslavite 65. godišnjicu Barbie lutke sa kolekcijom modnih lutaka koja ističe omiljene karijere fanova, kao što je ovaj set pop zvezde. Barbie lutka nosi profesionalni outfit sa prepoznatljivim ružičastim štiklama i dolazi sa 10 tematskih dodataka, uključujući rotirajuću pozornicu! Deca mogu da sanjaju velike snove — kolekcionari će želeti sve!', 
      tip: 'figure', uzrast: '3-10 godina', ciljnaGrupa: 'devojcica', datumProizvodnje: '2023-05-10', cena: 2399, slika: 'assets/igracke/barbie.jpg',
      recenzije: [ { id: 6, korisnikIme: 'Sofija Ra', ocena: 5, komentar: 'Moja pametna ćerkica obožava ovu lutku! Znate moja ćerka je najpametnija. Jel ste znali to?', datum: '2024-02-14' } ]
    },
    {
      id: 5, naziv: 'R/C 1:14 Mclaren P1 GTR', opis: 'Rastar McLaren P1 GTR R/C u razmeri 1:14, vrhunska licencirana replika jednog od najmoćnijih hiperautomobila na svetu. Ovaj model na daljinsko upravljanje predstavlja autentičnu kopiju legendarnog McLaren P1 GTR modela, poznatog po svom trkačkom dizajnu. Izrađen od strane renomiranog proizvođača Rastar, ovaj automobil se izdvaja po izuzetnoj preciznosti, kvalitetu izrade i mnoštvu detalja, što ga čini idealnim kako za igru, tako i za kolekcionarstvo. ',
       tip: 'vozila', uzrast: '6-14 godina', ciljnaGrupa: 'decak', datumProizvodnje: '2023-11-20', cena: 4499, slika: 'assets/igracke/mclaren.jpg',
      recenzije: [ { id: 7, korisnikIme: 'Luka Bodiroga', ocena: 5, komentar: 'Super brz! Leti kao bagrem.', datum: '2024-01-05' }, { id: 8, korisnikIme: 'Stefan Markovic', ocena: 4, komentar: 'Grmi, ta mala stvarno grmi.', datum: '2024-02-10' } ]
    },
    {
      id: 6, naziv: 'DISNEY PIXAR Super Bojanka', opis: 'Uskoči u čudesni Piksarov svet pomoću ove super bojanke! Sa preko 80 nalepnica, 40 super zabavnih stranica za bojenje i 8 bojica, vreme je za uzbudljivu avanturu sa omiljenim Piksarovim junacima.',
       tip: 'kreativne', uzrast: '4-12 godina', ciljnaGrupa: 'svi', datumProizvodnje: '2023-01-15', cena: 799, slika: 'assets/igracke/pixar.jpg',
      recenzije: [ { id: 9, korisnikIme: 'Mila Jovancic', ocena: 5, komentar: 'Super proizvod za ovaj novac', datum: '2024-01-30' }, { id: 10, korisnikIme: 'Jana Parkovic', ocena: 4, komentar: 'Super je bojanka, jedina mana je sto ima premalo boja za tu cenu.', datum: '2024-03-01' } ]
    },
    {
      id: 7, naziv: 'CLEMENTONI Science in 110 Experiments', opis: 'Da li ste spremni za eksperimentisanje i otkrivanje svih tajni nauke? Zahvaljujući ovom neverovatnom kompletu sa preko 100 eksperimenata, zabava nikada ne prestaje. Set sadrži sve neophodne materijale za izvođenje eksprerimenata i upoznavanje sa hemijom, fizikom, botanikom i optikom. Sve to ćete naučiti na lak, zabavan i zanimljiv način.Da li ste spremni za eksperimentisanje i otkrivanje svih tajni nauke? Zahvaljujući ovom neverovatnom kompletu sa preko 100 eksperimenata, zabava nikada ne prestaje. Set sadrži sve neophodne materijale za izvođenje eksprerimenata i upoznavanje sa hemijom, fizikom, botanikom i optikom. Sve to ćete naučiti na lak, zabavan i zanimljiv način.',
       tip: 'edukativne', uzrast: '8+ godina', ciljnaGrupa: 'svi', datumProizvodnje: '2025-08-30', cena: 4199, slika: 'assets/igracke/science.jpg',
      recenzije: [ { id: 11, korisnikIme: 'Nenad Vladimirovic', ocena: 5, komentar: 'Odlicna igracka, deca su pokusala da me otruju.', datum: '2024-02-20' } ]
    },
    {
      id: 8, naziv: 'Set od 2 Mini Gola', opis: 'Ovaj set je idealan za ljubitelje sporta koji žele da uživaju u igri. Kvalitetni materijali osiguravaju dugotrajnost seta i bezbednost tokom igre. Set je savršen za igru u zatvorenom prostoru ili na otvorenom, u zavisnosti od vremenskih uslova. Kroz igru sa ovim setom, deca mogu razviti timski duh, takmičarski duh i fizičku aktivnost.', 
      tip: 'sport', uzrast: '3+', ciljnaGrupa: 'decak', datumProizvodnje: '2023-04-01', cena: 3299, slika: 'assets/igracke/goal.jpg',
      recenzije: [ { id: 12, korisnikIme: 'Marko Kraljevic', ocena: 4, komentar: 'Solidan set, lopta je dobrog kvaliteta.', datum: '2024-01-15' } ]
    },
    {
      id: 9, naziv: 'DINO VALLEY T-Rex sa Svetlom i Zvukom', opis: 'Napravite mesta za kralja dinosaurusa! Najpopularniji dino od svih oživljava na vašu komandu sa ovim T-Rekom koji se aktivira pokretom. Njegova brzina, moć mozga, precizan vid i snaga vilice čine ga među najstrašnijim mesožderima ikada. Zamahnite rukom ispred T-Reka da bi mu glava skočila, čeljusti zakucale, ruke zasjale i oči zasjale! Čućete i režanje, urlanje i šištanje koje ledi krv! Takođe možete kontrolisati radnju pritiskom na jedno od nekoliko dugmadi ili pomeranjem njegovih nogu. ', 
      tip: 'zivotinje', uzrast: '1-6 godina', ciljnaGrupa: 'decak', datumProizvodnje: '2024-07-22', cena: 3999, slika: 'assets/igracke/dino.jpg',
      recenzije: [ { id: 13, korisnikIme: 'Tanja Ognjenovic', ocena: 3, komentar: 'Presladak! Dete spava s njim. Doduse mi ne spavamo otkad je dete dobilo ovo', datum: '2024-03-05' }, { id: 14, korisnikIme: 'Nina Fedor', ocena: 2, komentar: 'Ujelo je mog sina tri puta vec, nisam bas toliko zadovoljna moram da priznam', datum: '2024-03-10' } ]
    },
    {
      id: 10, naziv: 'LEGO ICONS Dune Atreides Royal Ornithopter', opis: 'LEGO Icons Dune Atreides Royal Ornithopter (10327) komplet za izgradnju za odrasle može biti sjajna ideja za poklon za obožavaoce Dune. Iznenadite svog omiljenog filmofila i odvojite kvalitetno vreme da napravite detaljnu repliku modela legendarne letelice House Atreides. Ova replika vrhunskog kvaliteta ima krila koja se mogu rasklopiti, stajni trap koji se može postaviti i kokpit koji se otvara. Komplet takođe uključuje 8 kultnih likova iz filma: Paul Atreides, Ladi Jessica, Gurney Halleck, Chani, Leto Atreides, Liet Kynes, Dankan Ajdaho i Baron Harkonnen u svojoj dugoj mantiji.', 
      tip: 'kocke', uzrast: '18+ godina', ciljnaGrupa: 'svi', datumProizvodnje: '2025-10-05', cena: 19999, slika: 'assets/igracke/dune.jpg',
      recenzije: [ { id: 15, korisnikIme: 'Aleksandar Cvetkovic', ocena: 5, komentar: 'Neverovatno prosto. Nivo detalja je besprekoran i stvarno sam se osecao kao malo dete dok sam gradio ovo.', datum: '2024-02-28' }, { id: 16, korisnikIme: 'Bojana Lalovic', ocena: 4, komentar: 'Set je preskup. Lego je poznat po ovakvim cenama ali stvarno vredi. Vredi svaku paru', datum: '2024-03-15' } ]
    },
    {
      id: 11, naziv: 'ECOIFFIER Gurmanski Kuvar Set', opis: 'Ecoiffier Gurmanski kuvar je moderna i kompaktna dečija kuhinja dizajnirana za male šefove uzrasta od 18 meseci i starije. Pripada ekološki osvešćenoj liniji "Vert Azur" koja se odlikuje pastelnim bojama i upotrebom recikliranih materijala. Karakteristike: Kuhinja je osmišljena tako da zauzima malo prostora, što je čini idealnom za svaku dečiju sobu. Set uključuje veliku rernu sa vratima koja se otvaraju, radnu ploču sa dve ringle za kuvanje, policu za odlaganje i prošireni deo za ručavanje. Sadrži ukupno 18 dodataka uključujući šerpe i kuhinjski pribor u modernom bakar dizajnu, konzervu graška, tanjire i escajg.', 
      tip: 'kreativne', uzrast: '2-7 godina', ciljnaGrupa: 'devojcica', datumProizvodnje: '2024-11-10', cena: 5999, slika: 'assets/igracke/kitchen.jpg',
      recenzije: [ { id: 17, korisnikIme: 'Jovana Haliberic', ocena: 5, komentar: 'Apsolutno predivna kuhinja! Vec treci put danas pravi rucak. Nismo gladni vise ali moramo da jedemo', datum: '2024-01-25' } ]
    },
    {
      id: 12, naziv: 'SMART GAMES Vozic sa Zivotinjama', opis: 'Pomozite najmlađima da od ranog detinjstva razviju logički način razmišljanja i svoju kreativnu stranu sa SmartMax Magnetnim konstruktorom My First Animal Train! Sa 22 magnetna dela slagalice klinci mogu uživati u sastavljanju svog vozića sa neobičnim putnicima u vidu divljih životinja. Na ovaj način, kod njih se podstiče razvoj kreativnog razmišljanje, kao i sposobnost pronalaženja rešenja za probleme. Magneti su izrađeni od najkvalitetnijeg materijala, izdržljivi su i dugotrajni', 
      tip: 'edukativne', uzrast: '1-5 godina', ciljnaGrupa: 'svi', datumProizvodnje: '2026-02-14', cena: 5199, slika: 'assets/igracke/smart.jpg',
      recenzije: [ { id: 18, korisnikIme: 'Ivan Rankov', ocena: 4, komentar: 'Super proizvod. Moje dete mi je lepilo magnete na glavi dok sam spavao', datum: '2024-02-18' }, { id: 19, korisnikIme: 'Katarina Zivkovic', ocena: 4, komentar: 'Prijatno me je iznenadila igracka, sasvim korektna', datum: '2024-03-08' } ]
    }
  ];

  dajSveIgracke(): Igracka[] { return [...this.igracke]; }
  dajIgrackuPoId(id: number): Igracka | undefined { return this.igracke.find(i => i.id === id); }

  pretraziIgracke(k: KriterijumiPretrage): Igracka[] {
    return this.igracke.filter(ig => {
      if (k.naziv && !ig.naziv.toLowerCase().includes(k.naziv.toLowerCase())) return false;
      if (k.opis && !ig.opis.toLowerCase().includes(k.opis.toLowerCase())) return false;
      if (k.tip && ig.tip !== k.tip) return false;

      if (k.uzrast) {
        const broj = parseInt(k.uzrast);
        if (!isNaN(broj)) {
          if (!this.proveraUzrasta(ig.uzrast, broj)) return false;
        } else {
          if (!ig.uzrast.toLowerCase().includes(k.uzrast.toLowerCase())) return false;
        }
      }

      if (k.ciljnaGrupa && ig.ciljnaGrupa !== k.ciljnaGrupa) return false;
      if (k.datumOd && ig.datumProizvodnje < k.datumOd) return false;
      if (k.datumDo && ig.datumProizvodnje > k.datumDo) return false;
      if (k.cenaMin !== undefined && ig.cena < k.cenaMin) return false;
      if (k.cenaMax !== undefined && ig.cena > k.cenaMax) return false;
      if (k.minOcena !== undefined && k.minOcena > 0 && this.izracunajProsekOcena(ig) < k.minOcena) return false;
      return true;
    });
  }

  
  private proveraUzrasta(uzrast: string, trazenGodine: number): boolean {
    const plusMatch = uzrast.match(/^(\d+)\+/);
    if (plusMatch) {
      return trazenGodine >= parseInt(plusMatch[1]);
    }

    const rangeMatch = uzrast.match(/^(\d+)-(\d+)/);
    if (rangeMatch) {
      const min = parseInt(rangeMatch[1]);
      const max = parseInt(rangeMatch[2]);
      return trazenGodine >= min && trazenGodine <= max;
    }

    return false;
  }


  izracunajProsekOcena(ig: Igracka): number {
    if (ig.recenzije.length === 0) return 0;
    return ig.recenzije.reduce((a, r) => a + r.ocena, 0) / ig.recenzije.length;
  }

  dodajRecenziju(igrackaId: number, ocena: number, komentar: string, korisnikIme: string): void {
    const ig = this.igracke.find(i => i.id === igrackaId);
    if (ig) ig.recenzije.push({ id: Date.now(), korisnikIme, ocena, komentar, datum: new Date().toISOString().split('T')[0] });
  }
}
