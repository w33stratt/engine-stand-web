import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { MasterJobDescDTO } from '../dto/master-job-desc.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { AddMasterJobDescDTO } from 'src/app/pages/master-job-desc/dto/add-master-job-desc.dto';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class MasterJobDescDataService extends HttpService<MasterJobDescDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getJobDescData(
    params?: object
  ): Observable<ResponseMaster<'jobDesc', MasterJobDescDTO[]>> {
    return this.get<any, ResponseMaster<'jobDesc', MasterJobDescDTO[]>>(
      'http://172.16.41.107:8004/api/rest/job-desc',
      params
    );
  }

  storeData(requestBody: AddMasterJobDescDTO): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-job-desc',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-job-desc',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-job-desc',
      requestBody
    );
  }
}
