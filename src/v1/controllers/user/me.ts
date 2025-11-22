import { RequestHandler, Response, NextFunction } from 'express';

import { IAuthenticateRequest } from '../../../interfaces/request';
import structuredResp from '../../../../src/services/resp.service';

let me: RequestHandler = async (req: IAuthenticateRequest, res: Response, next: NextFunction) => {
  try {
    const user = req.user;

    return structuredResp(req, res, true, "User data", 200, user);
  } catch (err) {
    next(err);
  }
};

export default me;
