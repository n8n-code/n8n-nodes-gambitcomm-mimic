import type { INodeProperties } from 'n8n-workflow';

export const webDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Web Get Args",
					"value": "Protocol Web Get Args",
					"action": "Show the agent's WEB argument structure",
					"description": "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/get/args"
						}
					}
				},
				{
					"name": "Protocol Web Get Config",
					"value": "Protocol Web Get Config",
					"action": "Show the agent's WEB configuration",
					"description": "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/get/config"
						}
					}
				},
				{
					"name": "Protocol Web Get Statistics",
					"value": "Protocol Web Get Statistics",
					"action": "Show the agent's WEB statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Web Get Trace",
					"value": "Protocol Web Get Trace",
					"action": "Show the agent's WEB traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/get/trace"
						}
					}
				},
				{
					"name": "Protocol Web Port Add",
					"value": "Protocol Web Port Add",
					"action": "Add the agent's WEB port",
					"description": "Add port",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/port/add/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Port Exists",
					"value": "Protocol Web Port Exists",
					"action": "Show the agent's WEB port",
					"description": "Check the port. 1 means existing, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/port/exists/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Port Remove",
					"value": "Protocol Web Port Remove",
					"action": "Remove the agent's WEB port",
					"description": "Remove port",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/port/remove/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Port Set",
					"value": "Protocol Web Port Set",
					"action": "Set the agent's WEB port attribute",
					"description": "Set port",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/port/set/{{$parameter[\"port\"]}}/{{$parameter[\"protocol\"]}}/{{$parameter[\"version\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Port Start",
					"value": "Protocol Web Port Start",
					"action": "Start the agent's WEB port",
					"description": "Start port",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/port/start/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Port Stop",
					"value": "Protocol Web Port Stop",
					"action": "Stop the agent's WEB port",
					"description": "Stop port",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/port/stop/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Set Config",
					"value": "Protocol Web Set Config",
					"action": "Set the agent's WEB configuration",
					"description": "Agent's WEB configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Set Trace",
					"value": "Protocol Web Set Trace",
					"action": "Set the agent's WEB traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/web/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Web Get Stats Hdr",
					"value": "Protocol Web Get Stats Hdr",
					"action": "Show the WEB statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/web/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/web/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the WEB argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Args"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/web/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the WEB configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Config"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/web/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show WEB statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/web/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether WEB tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Trace"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/protocol/msg/web/port/add/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Add"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to add WEB port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Add"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "TCP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Add"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Add"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/web/port/exists/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Exists"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show WEB configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Exists"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "TCP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Exists"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Exists"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/agent/{agentNum}/protocol/msg/web/port/remove/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Remove"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to remove WEB port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Remove"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "TCP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Remove"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Remove"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/web/port/set/{port}/{protocol}/{version}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Set"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set WEB port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Set"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "TCP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Set"
					]
				}
			}
		},
		{
			"displayName": "Protocol",
			"name": "protocol",
			"required": true,
			"description": "Encryption or related protocol",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Set"
					]
				}
			}
		},
		{
			"displayName": "Version",
			"name": "version",
			"required": true,
			"description": "Encryption or related protocol version",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Set"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Set"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/web/port/start/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Start"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to start WEB port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Start"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "TCP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Start"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Start"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/web/port/stop/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Stop"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to stop WEB port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Stop"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "TCP port",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Stop"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Port Stop"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/web/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the WEB configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the WEB configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the WEB configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Config"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/web/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the WEB tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the WEB tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/web/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Stats Hdr"
					]
				}
			}
		},
		{
			"displayName": "Basic Auth (Base64)",
			"name": "security_basicauth",
			"type": "string",
			"default": "",
			"description": "HTTP basic authentication for basicAuth",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ 'Basic ' + $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"WEB"
					],
					"operation": [
						"Protocol Web Get Stats Hdr"
					]
				}
			}
		},
];
