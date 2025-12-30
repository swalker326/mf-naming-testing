
    export type RemoteKeys = '@mfe/remote/Remote';
    type PackageType<T> = T extends '@mfe/remote/Remote' ? typeof import('@mfe/remote/Remote') :any;