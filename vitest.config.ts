import { defineConfig } from 'vitest/config';
import fs from 'node:fs';
import path from 'node:path';

function angularTemplatePlugin() {
    return {
        name: 'angular-template-loader',
        transform(code: string, id: string) {
            if (id.endsWith('.ts')) {
                code = code.replace(/templateUrl:\s*['"]([^'"]+)['"]/g, (_, file) => {
                    const fullPath = path.resolve(path.dirname(id), file);
                    if (fs.existsSync(fullPath)) {
                        const templateContent = fs.readFileSync(fullPath, 'utf8');
                        return `template: ${JSON.stringify(templateContent)}`;
                    }
                    return `template: ''`;
                });

                code = code.replace(/styleUrls:\s*\[\s*['"]([^'"]+)['"]\s*\]/g, (_, file) => {
                    const fullPath = path.resolve(path.dirname(id), file);
                    if (fs.existsSync(fullPath)) {
                        const styleContent = fs.readFileSync(fullPath, 'utf8');
                        return `styles: [${JSON.stringify(styleContent)}]`;
                    }
                    return `styles: []`;
                });
            }
            return { code, map: null };
        },
    };
}

export default defineConfig({
    plugins: [angularTemplatePlugin()],
    test: {
        globals: true,
        environment: 'happy-dom',
        setupFiles: ['./src/test-setup.ts'],
    },
});