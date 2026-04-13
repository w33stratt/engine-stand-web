import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { MasterCategoryDTO } from '../dto/master-category.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { AddMasterCategoryHazardDTO } from 'src/app/pages/master-category-hazard/dto/add-master-category-hazard.dto';
import { Injectable } from '@angular/core';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class MasterCategoryDataService extends HttpService<MasterCategoryDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getCategoryData(
    params?: object
  ): Observable<ResponseMaster<'category', MasterCategoryDTO[]>> {
    return this.get<any, ResponseMaster<'category', MasterCategoryDTO[]>>(
      'http://172.16.41.107:8004/api/rest/category',
      params
    );
  }

  storeData(requestBody: AddMasterCategoryHazardDTO): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-category',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-category',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-category',
      requestBody
    );
  }
}
