import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { MasterDestinationDTO } from '../dto/master-destination.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { AddMasterDestinationDTO } from 'src/app/pages/master-destination/dto/add-master-destination.dto';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class MasterDestinationDataService extends HttpService<MasterDestinationDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getDestinationData(
    params?: object
  ): Observable<ResponseMaster<'destination', MasterDestinationDTO[]>> {
    return this.get<any, ResponseMaster<'destination', MasterDestinationDTO[]>>(
      'http://172.16.41.107:8004/api/rest/destination',
      params
    );
  }

  storeData(requestBody: AddMasterDestinationDTO): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-destination',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-destination',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-destination',
      requestBody
    );
  }
}
