import { HttpClient, HttpHeaders } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { UserDataDTO } from '../dto/user-data.dto';
import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { KeycloakService } from 'keycloak-angular';

@Injectable()
export class UserDataService extends HttpService<UserDataDTO> {
  constructor(
    httpClient: HttpClient,
    private readonly keycloak: KeycloakService
  ) {
    super(httpClient);
  }

  getUser(personalNumber?: string): Observable<any> {
    if (!personalNumber) personalNumber = this.keycloak.getUsername();
    const headers = new HttpHeaders().set('x-api-key', '343C-ED0B-4137-B27E');

    const request = this.getCustomUrlWithHeader(
      'https://api.gmf-aeroasia.co.id/th/soe/v1/employee/' + personalNumber,
      headers
    );

    return request;
  }
}
