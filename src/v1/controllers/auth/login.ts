import { RequestHandler, CookieOptions, Response, NextFunction } from 'express';
import moment from 'moment';
import joi from 'joi';

import User from '../../../models/user.model';
import { JWT } from '../../../services/jwt';
import config from '../../../config/config';
import { IBodyRequest } from '../../../interfaces/request';
import { WrongCredentialsError } from '../../../../src/errors';
import structuredResp from '../../../../src/services/resp.service';

const JWTService = new JWT(config);

type ILoginRequest = IBodyRequest<{ email: string; password: string }>;

const loginBody = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(8).required(),
});

const login: RequestHandler = async (req: ILoginRequest, res: Response, next: NextFunction) => {
  try {
    const { error, value: data } = loginBody.validate(req.body, {
      abortEarly: false,
      allowUnknown: true,
    });

    if (error) {
      return structuredResp(req, res, false, 'validation faild', 400, error.details);
    }
    
    const { email, password } = data;

    const user = await User.findOne({ email });

    if (!user) {
      return next(new WrongCredentialsError());
    }

    if (!(await user.comparePassword(password))) {
      return next(new WrongCredentialsError());
    }

    const token = await JWTService.signPayload({ id: user.id });

    const options: CookieOptions = {
      httpOnly: true,
      secure: !config.isDevelopment,
      expires: moment().add(config.ACCESS_TOKEN_LIFETIME_MIN, 'minutes').toDate(),
      sameSite: 'strict',
    };
    res.cookie('Authorization', `Bearer ${token}`, options);

    return structuredResp(req, res, true, 'Logged In', 200, { token });
  } catch (err) {
    next(err);
  }
};

export default login;
