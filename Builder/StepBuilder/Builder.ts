interface UrlStep {
  withUrl(url: string): MethodStep;
}
interface MethodStep {
  withMethod(method: string): HeaderStep;
}
interface HeaderStep {
  withHeader(key: string, value: string): OptionalStep;
}
interface OptionalStep {
  withBody(body: string): OptionalStep;
  withTimeout(timeout: number): OptionalStep;
  withQueryParam(key: string, value: string): OptionalStep;
  build(): HttpRequest;
}

class HttpRequest {
  // private token
  private static readonly TOKEN = Symbol("HttpRequest");

  private readonly url: string;
  private readonly method: string;
  private readonly headers: Map<string, string>;
  private readonly queryParams: Map<string, string>;
  private readonly body?: string;
  private readonly timeout: number;

  // constructor is not callable without token
  private constructor(
    token: symbol,
    url: string,
    method: string,
    headers: Map<string, string>,
    timeout: number,
    queryParams: Map<string, string>,
    body?: string,
  ) {
    if (token !== HttpRequest.TOKEN) {
      throw new Error("Use HttpRequest.builder()");
    }

    this.url = url;
    this.method = method;
    this.headers = headers;
    this.body = body;
    this.timeout = timeout;
    this.queryParams = queryParams;
  }

  static builder(): UrlStep {
    return new HttpRequestBuilder();
  }

  // factory only Builder can use
  static create(
    url: string,
    method: string,
    headers: Map<string, string>,
    body?: string,
    timeout: number = 30,
    queryParams: Map<string, string> = new Map()
  ): HttpRequest {
    return new HttpRequest(
      HttpRequest.TOKEN,
      url,
      method,
      headers,
      timeout,
      queryParams,
      body
    );
  }

  execute(): void {
    console.log("Executing HTTP", this.method, "request on", this.url);
  }
}

class HttpRequestBuilder
  implements UrlStep, MethodStep, HeaderStep, OptionalStep {

  private url!: string;
  private method!: string;
  private headers = new Map<string, string>();
  private queryParams = new Map<string, string>();
  private body?: string;
  private timeout = 30;

  withUrl(url: string): MethodStep {
    this.url = url;
    return this;
  }

  withMethod(method: string): HeaderStep {
    this.method = method;
    return this;
  }

  withHeader(key: string, value: string): OptionalStep {
    this.headers.set(key, value);
    return this;
  }

  withBody(body: string): OptionalStep {
    this.body = body;
    return this;
  }

  withTimeout(timeout: number): OptionalStep {
    this.timeout = timeout;
    return this;
  }

  withQueryParam(key: string, value: string): OptionalStep {
    this.queryParams.set(key, value);
    return this;
  }

  build(): HttpRequest {
    return HttpRequest.create(
      this.url,
      this.method,
      this.headers,
      this.body,
      this.timeout,
      this.queryParams
    );
  }
}

const req = HttpRequest.builder()
  .withUrl("http://example.com")
  .withMethod("GET")
  .withHeader("Content-Type", "application/json")
  .build();

req.execute();

// new HttpRequest(...) ❌ not possible (token missing)
