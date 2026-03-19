

export interface Korisnik {
  id: number;
  ime: string;
  prezime: string;
  email: string;
  telefon: string;
  adresa: string;
  omiljeniTipovi: string[]; 
  lozinka: string;
}

export interface RegistracijaForma {
  ime: string;
  prezime: string;
  email: string;
  telefon: string;
  adresa: string;
  omiljeniTipovi: string[];
  lozinka: string;
  potvrdaLozinke: string;
}


export interface PrijavaForma {
  email: string;
  lozinka: string;
}
