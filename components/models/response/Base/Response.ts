type ApiResponse<T> = {
  statusCode: number;        // يعادل HttpStatusCode
  meta?: unknown;            // يعادل object
  succeeded: boolean;        // يعادل bool
  message: string;           // يعادل string
  error: string[];           // يعادل List<string>
  data: T;                   // يعادل T
}
