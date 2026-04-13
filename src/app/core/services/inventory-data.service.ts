import { HttpClient } from '@angular/common/http';
import { HttpService } from 'src/app/providers/http/http.service';
import { InventoryDTO } from '../dto/inventory.dto';
import { Observable, lastValueFrom } from 'rxjs';
import { Injectable } from '@angular/core';

export type ResponseMaster<U extends string, T> = Record<U, T>;

@Injectable()
export class InventoryDataService extends HttpService<InventoryDTO> {
  constructor(private readonly _httpClient: HttpClient) {
    super(_httpClient);
  }

  getInventoryData(
    params?: object
  ): Observable<ResponseMaster<'inventory', InventoryDTO[]>> {
    return this.get<any, ResponseMaster<'inventory', InventoryDTO[]>>(
      'http://172.16.41.107:8004/api/rest/inventory',
      params
    );
  }

  storeData(requestBody: any): Observable<any> {
    return this.post(
      'http://172.16.41.107:8004/api/rest/add-inventory',
      requestBody
    );
  }

  updateData(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/update-inventory',
      requestBody
    );
  }

  outgoingInventory(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/outgoing-inventory',
      requestBody
    );
  }

  incomingInventory(requestBody: object): Observable<any> {
    return this.put(
      'http://172.16.41.107:8004/api/rest/incoming-inventory',
      requestBody
    );
  }

  destroyData(requestBody: object): Observable<any> {
    return this.delete(
      'http://172.16.41.107:8004/api/rest/delete-inventory',
      requestBody
    );
  }

  getDataById(
    id: number
  ): Observable<ResponseMaster<'inventoryData', InventoryDTO>> {
    return this.show<any, ResponseMaster<'inventoryData', InventoryDTO>>(
      'http://172.16.41.107:8004/api/rest/show-inventory-data/' + id
    );
  }
}
