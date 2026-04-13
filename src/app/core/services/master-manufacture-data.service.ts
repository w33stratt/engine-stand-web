import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { MasterManufactureDTO } from '../dto/master-manufacture.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { AddMasterManufactureDTO } from 'src/app/pages/master-manufacture/dto/add-master-manufacture.dto';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class MasterManufactureDataService extends HttpService<MasterManufactureDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getManufactureData(
    params?: object
  ): Observable<ResponseMaster<'manufacture', MasterManufactureDTO[]>> {
    return this.get<any, ResponseMaster<'manufacture', MasterManufactureDTO[]>>(
      'http://172.16.41.107:8004/api/rest/manufacture',
      params
    );
  }

  storeData(requestBody: AddMasterManufactureDTO): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-manufacture',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-manufacture',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-manufacture',
      requestBody
    );
  }
}
