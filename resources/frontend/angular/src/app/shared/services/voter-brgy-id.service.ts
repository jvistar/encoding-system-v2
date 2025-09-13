import { Injectable } from '@angular/core';
import { BarangayService } from './barangay.service';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class VoterBrgyIdService {

  constructor(private brgySvc: BarangayService) { }

  modifyVotersBrgy(voters: any[]): Observable<any[]> {
    return this.brgySvc.getAllBarangays().pipe(
      map((response: any) => {
        const brgyList = response.data || []; // Default to empty array if data is undefined
        return voters.map(voter => {
          const voterBrgy = voter?.brgy || ''; // Handle undefined voter.brgy
          const matchedBrgy = brgyList.find((brgy: any) => {
            const brgyName = brgy?.name || ''; // Handle undefined brgy.name
            return brgyName.toLowerCase().includes(voterBrgy.toLowerCase()) ||
                   voterBrgy.toLowerCase().includes(brgyName.toLowerCase());
          });
          return {
            ...voter,
            brgy: matchedBrgy ? matchedBrgy.id : null, // Replace brgy with id or set to null if no match
          };
        });
      })
    );
  }
  
}
