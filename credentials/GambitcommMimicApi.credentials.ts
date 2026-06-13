import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class GambitcommMimicApi implements ICredentialType {
        name = 'N8nDevGambitcommMimicApi';

        displayName = 'Gambitcomm Mimic API';

        icon: Icon = { light: 'file:../nodes/GambitcommMimic/gambitcomm-mimic.png', dark: 'file:../nodes/GambitcommMimic/gambitcomm-mimic.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'http://gambitcomm.local',
                        required: true,
                        placeholder: 'http://gambitcomm.local',
                        description: 'The base URL of your Gambitcomm Mimic API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
