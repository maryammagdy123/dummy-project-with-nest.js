import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { Request } from 'express';

//decoraters naming convenient is Bascal case
/**
 * factory is  an arrow key funnction
 * enhancers?: ParamDecoratorEnhancer[]
 */
export const Body = createParamDecorator(
  (data: string, ctx: ExecutionContext) => {
    console.log(data);
    const req = ctx.switchToHttp().getRequest<Request>();
    return data ? req.body[data] : req.body;
  },
);

// function fn(@Body() x:{username:string}) {
//     x.username
// }
// fn({username:"Mariam"})

export class User {
  fn(@Body() x: { username: string }) {
    return x.username;
  }
}
