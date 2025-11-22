import { Request, Response } from "express";

export default function structuredResp(req:Request, res: Response, status: boolean, message: string, code: number, data:any) {
    // console.log(req.url);
    // console.log(req.params);
    // console.log(req.body);
    // console.log(message);
    return res.status(code).json({ status, message, data });
}