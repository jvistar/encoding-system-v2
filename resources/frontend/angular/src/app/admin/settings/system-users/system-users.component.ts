import { Component, ViewChild } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Iuser } from '../../../shared/models/iuser';
import { UserService } from '../../../shared/services/user.service';
import { HashService } from '../../../shared/services/hash.service';
import { IServerResponse } from '../../../shared/models/iserver-response';
import { HttpErrorResponse } from '@angular/common/http';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { EditUserComponent } from './edit-user/edit-user.component';
import { ConfirmResetPasswordComponent } from './confirm-reset-password/confirm-reset-password.component';
@Component({
  selector: 'app-system-users',
  standalone: true,
  imports: [
    MatTableModule,
    MatIconModule,
    MatPaginatorModule,
    MatButtonModule,
    MatTooltipModule,
  ],
  templateUrl: './system-users.component.html',
  styleUrl: './system-users.component.scss',
})
export class SystemUsersComponent {
  displayedColumns: string[] = ['user', 'username', 'level', 'actions'];
  @ViewChild(MatPaginator) paginator: MatPaginator | null = null;
  users: MatTableDataSource<Iuser> = new MatTableDataSource();

  constructor(private userSvc: UserService, private hashSvc: HashService, private matDialog: MatDialog) {
    this.getUsers();
  }

  getUsers() {
    const token = this.hashSvc.getItem('auth_token') as string;
    this.userSvc.getUsers(token).subscribe({
      next: (response: IServerResponse) => {
        const processedData = response.data.map((item: any) => {
          const [firstname = '', mi = '', lastname = ''] = item.name.split(',');

          return {
            ...item,
            firstname: firstname.trim(),
            mi: mi.trim(),
            lastname: lastname.trim(),
          };
        });

        this.users = new MatTableDataSource<Iuser>(processedData);
      },
      error: (error: HttpErrorResponse) => {
        console.error(error);
      },
    });
  }

  editUser(user: Iuser) {
    this.matDialog.open(EditUserComponent, {
      width: '450px',
      data: {
        id: user.id,
        firstname: user.firstname,
        mi: user.mi,
        lastname: user.lastname,
        level: user.level,
        username: user.username
      }
    }).afterClosed().subscribe(() => {
      this.getUsers();
    });
  }

  onNewUserDialogClosed() {
    this.getUsers();
  }

  confirmResetPassword(user: Iuser) {
    const userId = user.id;
    this.matDialog.open(ConfirmResetPasswordComponent, 
      { 
        data: {
          id: user.id,
          firstname: user.firstname,
          lastname: user.lastname
        },
        width: '350px'
      }
    ).afterClosed().subscribe(() => {
      this.getUsers();
    });
  }
}
