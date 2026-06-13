import type { INodeProperties } from 'n8n-workflow';

export const coapDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Coap Get Args",
					"value": "Protocol Coap Get Args",
					"action": "Show the agent's COAP argument structure",
					"description": "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/coap/get/args"
						}
					}
				},
				{
					"name": "Protocol Coap Get Config",
					"value": "Protocol Coap Get Config",
					"action": "Show the agent's COAP configuration",
					"description": "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/coap/get/config"
						}
					}
				},
				{
					"name": "Protocol Coap Get Statistics",
					"value": "Protocol Coap Get Statistics",
					"action": "Show the agent's COAP statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/coap/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Coap Get Trace",
					"value": "Protocol Coap Get Trace",
					"action": "Show the agent's COAP traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/coap/get/trace"
						}
					}
				},
				{
					"name": "Protocol Coap Set Config",
					"value": "Protocol Coap Set Config",
					"action": "Set the agent's COAP configuration",
					"description": "Agent's COAP configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/coap/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Coap Set Trace",
					"value": "Protocol Coap Set Trace",
					"action": "Set the agent's COAP traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/coap/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Coap Get Stats Hdr",
					"value": "Protocol Coap Get Stats Hdr",
					"action": "Show the COAP statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/coap/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/coap/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the COAP argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Args"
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
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/coap/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the COAP configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Config"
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
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/coap/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show COAP statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Statistics"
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
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/coap/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether COAP tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Trace"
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
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/coap/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the COAP configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the COAP configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the COAP configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Config"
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
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/coap/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the COAP tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the COAP tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Trace"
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
						"COAP"
					],
					"operation": [
						"Protocol Coap Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/coap/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Stats Hdr"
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
						"COAP"
					],
					"operation": [
						"Protocol Coap Get Stats Hdr"
					]
				}
			}
		},
];
