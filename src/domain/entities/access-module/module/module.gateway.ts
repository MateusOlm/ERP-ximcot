import { Module } from "@/domain/entities/access-module/module/module";

export interface ModuleGateway {
    save(module: Module): Promise<Module>;
    update(module: Module): Promise<Module>;
    list(): Promise<Module[]>;
    findById(id: string): Promise<Module>;
}