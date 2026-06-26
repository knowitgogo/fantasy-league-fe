import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (
  req,
  next,
) => {
  const token = localStorage.getItem('token');

  if (token) {
    const clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });

    return next(clonedRequest);
  }

  return next(req);
};
//Before going to Laravel, Angular sends it to:authInterceptor So:(req, next)becomes:
// req
// ↓
// GET /dashboard-data
// Clone Request req.clone() Why? Angular requests are read-only.You cannot modify:req directly.So Angular creates a copy.Example:
//Original:
// GET /dashboard-data
// Copy:
// GET /dashboard-data
// Authorization:
// Bearer 8|WLdCA...