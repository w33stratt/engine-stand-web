import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { PmiControlDTO } from '../dto/pmi-control.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { AddDataPmiControlDTO } from 'src/app/pages/pmi-control/sub-pages/insert-pmi-data/dto/add-data-pmi-control.dto';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class PmiControlDataService extends HttpService<PmiControlDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getPmiControlData(
    params?: object
  ): Observable<ResponseMaster<'pmiControl', PmiControlDTO[]>> {
    return this.get<any, ResponseMaster<'pmiControl', PmiControlDTO[]>>(
      'http://172.16.41.107:8004/api/rest/pmi-control',
      params
    );
  }

  storeData(requestBody: object): Observable<any> {
    return this.post2(
      'http://172.16.41.107:8004/api/rest/add-pmi-controls',
      requestBody
    );
  }

  getDataById(
    id: number
  ): Observable<ResponseMaster<'pmiControlData', PmiControlDTO>> {
    return this.show<any, ResponseMaster<'pmiControlData', PmiControlDTO>>(
      'http://172.16.41.107:8004/api/rest/show-pmi-control-data/' + id
    );
  }
}
