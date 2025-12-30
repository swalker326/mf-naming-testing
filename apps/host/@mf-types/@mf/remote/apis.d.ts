
    export type RemoteKeys = '@mf/remote/Remote';
    type PackageType<T> = T extends '@mf/remote/Remote' ? typeof import('@mf/remote/Remote') :any;