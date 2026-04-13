import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { MasterRectificationDTO } from '../dto/master-rectification.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { AddMasterRectificationDTO } from 'src/app/pages/master-rectification/dto/add-master-rectification.dto';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class MasterRectificationDataService extends HttpService<MasterRectificationDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getRectificationData(
    params?: object
  ): Observable<ResponseMaster<'rectificationData', MasterRectificationDTO[]>> {
    return this.get<
      any,
      ResponseMaster<'rectificationData', MasterRectificationDTO[]>
    >('http://172.16.41.107:8004/api/rest/get-rectification', params);
  }

  storeData(requestBody: AddMasterRectificationDTO): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-rectification',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-rectification',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-rectification',
      requestBody
    );
  }
}
