import { RequestHandler, Response, NextFunction } from 'express';
import joi from 'joi';

import User, { IUser } from '../../../models/user.model';
import { IBodyRequest } from '../../../interfaces/request';
import { Email } from '../../../services/email';
import config from '../../../config/config';
import structuredResp from '../../../../src/services/resp.service';
import { InvalidEmailError } from '../../../../src/errors';

const emailService = new Email(config);

type ISignupRequest = IBodyRequest<IUser>;

const signupBody = joi.object({
  email: joi.string().email().required(),
  password: joi.string().min(8).required(),
  name: joi.string().min(3).required(),
  preferredTone: joi.string().required(),
  customTones: joi.array().items(joi.string().required()).required(),
});

const signup: RequestHandler = async (req: ISignupRequest, res: Response, next: NextFunction) => {
  try {
    const { error, value: data } = signupBody.validate(req.body, {
      abortEarly: false,
      allowUnknown: true,
    });

    if (error) {
      return structuredResp(req, res, false, 'validation faild', 400, error.details);
    }

    const isExist = await User.findOne({ email: data.email });
    if (isExist) {
      next(new InvalidEmailError());
    }

    const user = new User(data);
    await user.save();

    // const mailOptions = {
    //   from: config.SMTP_FROM_EMAIL,
    //   to: email,
    //   subject: `Welcome`,
    //   html: `
    //       <div>
    //         <h3>Hello: ${email}</h3>
    //       </div>
    //     `,
    // };
    // await emailService.sendSimpleMail(mailOptions);

    const resp = user.toJSON();
    return structuredResp(req, res, true, 'OTP sent', 200, resp);
  } catch (err) {
    next(err);
  }
};

export default signup;
