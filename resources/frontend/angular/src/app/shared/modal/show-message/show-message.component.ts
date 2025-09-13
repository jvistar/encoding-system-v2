import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import {MatButtonModule} from '@angular/material/button';
import { Ishowmessage } from '../../models/ishowmessage';
@Component({
  selector: 'app-show-message',
  standalone: true,
  imports: [MatDialogModule,MatButtonModule],
  templateUrl: './show-message.component.html',
  styleUrl: './show-message.component.scss',
})
export class ShowMessageComponent {

  constructor(
    private matDialogRef: MatDialogRef<ShowMessageComponent>,
    @Inject(MAT_DIALOG_DATA) public dialog: Ishowmessage) {

  }

  affirmative(e: number) {
    this.matDialogRef.close(e);
  }

  negative(e: number) {
    this.matDialogRef.close(e);
  }
}
