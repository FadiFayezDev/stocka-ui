type ApiResponse = {
  statusCode: number;        // يعادل HttpStatusCode
  meta?: unknown;            // يعادل object
  succeeded: boolean;        // يعادل bool
  message: string;           // يعادل string
  error: string[];           // يعادل List<string>
  data: unknown;                   // يعادل T
}
