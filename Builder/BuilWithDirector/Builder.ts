class HttpRequest {
    private url?: string;
    private method?: string;
    private headers: Map<string, string>;
    private body?: string;
    private timeout: number;
    private queryParams: Map<string, string>;

    // Private constructor (only Builder can create it)
    private constructor() {
        this.headers = new Map();
        this.queryParams = new Map();
        this.timeout = 30;
    }

    public execute(): void {
        console.log("Executing HTTP", this.method, "request on", this.url);
        this.headers.forEach((value, key) => {
            console.log(key, ":", value);
        });
        console.log("Body:", this.body);
        console.log("Timeout:", this.timeout, "seconds");

        this.queryParams.forEach((value, key) => {
            console.log(key, ":", value);
        });

        console.log("Request completed successfully");
    }

    // -------- Nested Builder --------
    public static Builder = class HttpRequestBuilder{
        private req: HttpRequest;

        constructor() {
            this.req = new HttpRequest();
        }

        withUrl(url: string): this {
            this.req.url = url;
            return this;
        }

        withMethod(method: string): this {
            this.req.method = method;
            return this;
        }

        withHeader(key: string, value: string): this {
            this.req.headers.set(key, value);
            return this;
        }

        withBody(body: string): this {
            this.req.body = body;
            return this;
        }

        withTimeout(timeout: number): this {
            this.req.timeout = timeout;
            return this;
        }

        withQueryParam(key: string, value: string): this {
            this.req.queryParams.set(key, value);
            return this;
        }

        build(): HttpRequest {
            return this.req;
        }
    };
}

class HttpDirector{
    public static getRequest():HttpRequest{
        const req = new HttpRequest.Builder()
        .withUrl("http://example.com")
        .withMethod("GET")
        .build();
        return req;
    }

    public static postRequest():HttpRequest{
        const req = new HttpRequest.Builder()
        .withUrl("http://example.com")
        .withMethod("POST")
        .withHeader("Content-Type", "application/json")
        .withBody("Hello World")
        .withTimeout(30)
        .withQueryParam("key", "value")
        .build();
        return req;
    }
}

class ClientRequestDirector {
    static main(): void {
        const req = new HttpRequest.Builder()
            .withUrl("https://example.com")
            .withMethod("PUT")
            .withHeader("Content-Type", "application/json")
            .withBody("Hello World")
            .withTimeout(30)
            .withQueryParam("key", "value")
            .build();

        req.execute();

        // ❌ These are now impossible:
        // req.url = "hack";
        // req.headers.set("X", "Y");

        const getReq = HttpDirector.getRequest();
        const postReq = HttpDirector.postRequest();

        getReq.execute();
        postReq.execute();
    }
}


ClientRequestDirector.main();