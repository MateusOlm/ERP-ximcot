import { Module } from "./module";

export interface ModuleGateway {
    save(module: Module): Promise<Module>;
    update(module: Module): Promise<Module>;
    list(): Promise<Module[]>;
    findById(id: string): Promise<Module>;
}