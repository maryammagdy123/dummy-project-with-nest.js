import {
  Model,
  MongooseUpdateQueryOptions,
  ProjectionType,
  QueryFilter,
  QueryOptions,
  Types,
  UpdateQuery,
} from 'mongoose';

export abstract class AbstractRepository<T> {
  protected constructor(private _model: Model<T>) {}

  public async create(item: Partial<T>) {
    const doc = new this._model(item);
    return doc.save();
  }

  public findOne(
    filter: QueryFilter<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions,
  ) {
    return this._model.findOne(filter, projection, options);
  }

  public find(
    filter: QueryFilter<T>,
    projection?: ProjectionType<T>,
    options?: QueryOptions,
  ) {
    return this._model.find(filter, projection, options);
  }
  public findById(
    id: Types.ObjectId | string,
    projection?: ProjectionType<T>,
    options?: QueryOptions,
  ) {
    return this._model.findById(id, projection, options);
  }

  public findByIdAndUpdate(
    id: Types.ObjectId,
    update: UpdateQuery<T>,
    options: QueryOptions = {},
  ) {
    return this._model.findByIdAndUpdate(id, update, {
      ...options,
      returnDocument: 'after',
    });
  }
  public findByIdAndDelete(id: Types.ObjectId) {
    return this._model.findByIdAndDelete(id);
  }
  public deleteOne(filter: QueryFilter<T>) {
    return this._model.deleteOne(filter);
  }

  public updateOne(
    filter: QueryFilter<T>,
    update: UpdateQuery<T>,
    options?: MongooseUpdateQueryOptions,
  ) {
    return this._model.updateOne(filter, update, options);
  }
  public aggregate(pipeline: any[]) {
    return this._model.aggregate(pipeline);
  }
  public findAllPopulated(path: string) {
    return this._model.find().populate(path);
  }
}
