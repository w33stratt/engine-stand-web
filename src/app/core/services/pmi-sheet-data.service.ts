import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { PmiSheetDTO } from '../dto/pmi-sheet.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';
import { AddPmiSheetDTO } from 'src/app/pages/pmi-sheet/dto/add-pmi-sheet.dto';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class PmiSheetService extends HttpService<PmiSheetDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getPmiSheetData(
    params?: object
  ): Observable<ResponseMaster<'mPmiSheet', PmiSheetDTO[]>> {
    return this.get<any, ResponseMaster<'mPmiSheet', PmiSheetDTO[]>>(
      'http://172.16.41.107:8004/api/rest/pmi-sheet',
      params
    );
  }

  storeData(requestBody: AddPmiSheetDTO): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-pmi-sheet',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-pmi-sheet',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-pmi-sheet',
      requestBody
    );
  }
}
