export interface Serializable<T> {
    serialize(): JSON;
    deserialize(): T;
}