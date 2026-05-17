import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'initiales',
  standalone: true
})
export class InitialesPipe implements PipeTransform {
  transform(valeur: string, sep: string = '.'): string {
    if (!valeur || valeur.trim() === '') return '';
    
    return valeur
      .trim()
      .split(' ') // Sépare les mots: ['Ahmed', 'Benali']
      .filter(mot => mot.length > 0) // Retire les espaces vides
      .map(mot => mot[0].toUpperCase()) // Prend la 1ère lettre en MAJUSCULE: ['A', 'B']
      .join(sep); // Assemble avec le séparateur: 'A.B'
  }
}
