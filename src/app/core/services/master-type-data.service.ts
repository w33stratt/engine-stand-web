import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { MasterTypeDTO } from '../dto/master-type.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { AddMasterEngineDTO } from 'src/app/pages/master-engine-type/dto/add-master-engine-type.dto';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class MasterTypeDataService extends HttpService<MasterTypeDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getTypeData(
    params?: object
  ): Observable<ResponseMaster<'mType', MasterTypeDTO[]>> {
    return this.get<any, ResponseMaster<'mType', MasterTypeDTO[]>>(
      'http://172.16.41.107:8004/api/rest/type',
      params
    );
  }

  storeData(requestBody: AddMasterEngineDTO): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-type',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-type',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-type',
      requestBody
    );
  }
}
