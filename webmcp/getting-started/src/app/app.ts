import {
    DocumentEditorContainer,
    Ribbon
} from '@syncfusion/ej2-documenteditor';
import { WebMcp, DocumentEditorWebMcp } from '@syncfusion/ej2-webmcp';

WebMcp.Inject(DocumentEditorWebMcp);
DocumentEditorContainer.Inject(Ribbon);

// Tools that change or export the document need user approval on browser WebMCP; without onApprove they are hidden.
WebMcp.configure({
  onApprove: (request) => window.confirm(`Allow the AI to run "${request.tool}"?`)
});

const container: DocumentEditorContainer = new DocumentEditorContainer({
    serviceUrl: 'https://document.syncfusion.com/web-services/docx-editor/api/documenteditor/',
    height: '590px',
    enableToolbar: true,
    toolbarMode: 'Ribbon',
    created: () => {
        container.documentEditor.documentName = 'WebMCP Tool Demo';
        WebMcp.register(container.documentEditor, { name: 'container', allowRawDataRead: true, enabledTools: DocumentEditorWebMcp.catalog(container.documentEditor).map(t => t.name) });
    }
});

container.appendTo('#container');

document.title = 'WebMCP Tool Demo - DocumentEditorContainer';
