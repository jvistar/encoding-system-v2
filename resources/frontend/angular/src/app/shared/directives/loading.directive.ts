import { Directive } from '@angular/core';
import { Subscription } from 'rxjs';
import { LoadingService } from '../services/loading.service';

@Directive({
  selector: '[appLoading]',
  standalone: true
})
export class LoadingDirective {
  private subscription!: Subscription;

  constructor(private loadingService: LoadingService) {}

  ngOnInit(): void {
    this.subscription = this.loadingService.loading$.subscribe((isLoading) => {
      if (isLoading) {
        document.body.classList.add('loading');
      } else {
        document.body.classList.remove('loading');
      }
    });
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

}
