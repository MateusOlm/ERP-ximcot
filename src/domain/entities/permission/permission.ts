export type PermissionProps = {
    userForeignId: string;
    moduleForeignId: string;
    permissionMethodForeignId: string;
    isEnable: boolean;
}

export class Permission {
    private constructor(private props: PermissionProps) {}

    public static create(
        userForeignId: string,
        moduleForeignId: string,
        permissionMethodForeignId: string,
        isEnable: boolean,
    ) {
        return new Permission({
            userForeignId,
            moduleForeignId,
            permissionMethodForeignId,
            isEnable
        });
    }

    public get userForeignId(): string {
        return this.props.userForeignId;
    }

    public get moduleForeignId(): string {
        return this.props.moduleForeignId;
    }

    public get permissionMethodForeignId(): string {
        return this.props.permissionMethodForeignId;
    }

    public get isEnable(): boolean {
        return this.props.isEnable;
    }
}