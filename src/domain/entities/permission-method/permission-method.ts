export type PermissionMethodProps = {
    id: string;
    method: string;
}

export class PermissionMethod {
    private constructor(private props: PermissionMethodProps) {}

    public static create(
        id: string = crypto.randomUUID().toString(),
        method: string
    ) {
        return new PermissionMethod({
            id,
            method
        });
    }

    public get id(): string {
        return this.props.id;
    }

    public get method(): string {
        return this.props.method;
    }
}