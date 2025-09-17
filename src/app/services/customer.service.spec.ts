import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CustomerService } from './customer.service';

describe('CustomerService', () => {
  let svc: CustomerService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CustomerService]
    });
    svc = TestBed.inject(CustomerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => httpMock.verify());

  it('should fetch customer by id', () => {
    const fake = { id: 'c1', name: 'Alice' };
    svc.getCustomer('c1').subscribe(res => expect(res).toEqual(fake));
    const req = httpMock.expectOne('/api/customers/c1');
    expect(req.request.method).toBe('GET');
    req.flush(fake);
  });
});
