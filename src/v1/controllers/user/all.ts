import { RequestHandler, Response, NextFunction } from 'express';

import User from '../../../models/user.model';
import { IQueryRequest } from '../../../interfaces/request';
import structuredResp from '../../../../src/services/resp.service';

let all: RequestHandler = async (req: IQueryRequest<{ role?: string }>, res: Response, next: NextFunction) => {
  try {
    const users = await User.find();
    const enrichedData = users.map((user) => user.toJSON());
    return structuredResp(req, res, true, 'All users', 200, enrichedData);
  } catch (err) {
    next(err);
  }
};

export default all;
