import {
    DocumentEditorContainer,
    Ribbon
} from '@syncfusion/ej2-documenteditor';
import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';

WebMcp.Inject(DocumentEditorWebMcp);
DocumentEditorContainer.Inject(Ribbon);

const container: DocumentEditorContainer = new DocumentEditorContainer({
    serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/', // Set service URL for document operations
    height: '590px',
    enableToolbar: true,
    toolbarMode: 'Ribbon',
    created: () => {
        container.documentEditor.documentName = 'WebMCP Tool Demo';
        WebMcp.register(container.documentEditor, { name: 'container' });
    }
});

container.appendTo('#container');

document.title = 'WebMCP Tool Demo - DocumentEditorContainer';
