export class HttpError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "HttpError";
    this.status = status;
  }
}

export const isServerError = (error: Error) =>
  error instanceof HttpError ? error.status >= 500 : true;

export const shouldRetry = (failureCount: number, error: Error) => {
  if (error instanceof HttpError && error.status < 500) {
    return false;
  }

  return failureCount < 2;
};

export const parseHttpError = async (response: Response, fallback: string) => {
  const body = (await response.json().catch(() => null)) as { error?: string } | null;
  return new HttpError(body?.error ?? fallback, response.status);
};
