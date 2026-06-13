import type { INodeProperties } from 'n8n-workflow';

export const syslogDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Syslog Get Args",
					"value": "Protocol Syslog Get Args",
					"action": "Show the agent's SYSLOG argument structure",
					"description": "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/get/args"
						}
					}
				},
				{
					"name": "Protocol Syslog Get Config",
					"value": "Protocol Syslog Get Config",
					"action": "Show the agent's SYSLOG configuration",
					"description": "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/get/config"
						}
					}
				},
				{
					"name": "Protocol Syslog Get Statistics",
					"value": "Protocol Syslog Get Statistics",
					"action": "Show the agent's SYSLOG statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Syslog Get Trace",
					"value": "Protocol Syslog Get Trace",
					"action": "Show the agent's SYSLOG traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/get/trace"
						}
					}
				},
				{
					"name": "Protocol Syslog Get Attr",
					"value": "Protocol Syslog Get Attr",
					"action": "Show the outgoing message's attributes",
					"description": "Attribute can be server , sequence , separator , hostname , timestamp",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/get/{{$parameter[\"attr\"]}}"
						}
					}
				},
				{
					"name": "Protocol Syslog Send",
					"value": "Protocol Syslog Send",
					"action": "Set the agent's SYSLOG traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/send/{{$parameter[\"pri\"]}}"
						}
					}
				},
				{
					"name": "Protocol Syslog Set Config",
					"value": "Protocol Syslog Set Config",
					"action": "Set the agent's SYSLOG configuration",
					"description": "Agent's SYSLOG configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Syslog Set Trace",
					"value": "Protocol Syslog Set Trace",
					"action": "Set the agent's SYSLOG traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Syslog Set Attr",
					"value": "Protocol Syslog Set Attr",
					"action": "Set the outgoing message's attributes",
					"description": "Attribute can be server , sequence , separator , hostname , timestamp",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/syslog/set/{{$parameter[\"attr\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Syslog Get Stats Hdr",
					"value": "Protocol Syslog Get Stats Hdr",
					"action": "Show the SYSLOG statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/syslog/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/syslog/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the SYSLOG argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Args"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/syslog/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the SYSLOG configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Config"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/syslog/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show SYSLOG statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Statistics"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/syslog/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether SYSLOG tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Trace"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/syslog/get/{attr}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Attr"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SYSLOG tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Attr"
					]
				}
			}
		},
		{
			"displayName": "Attr",
			"name": "attr",
			"required": true,
			"description": "Attribute",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Attr"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Attr"
					]
				}
			}
		},
		{
			"displayName": "POST /mimic/agent/{agentNum}/protocol/msg/syslog/send/{pri}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SYSLOG tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "Pri",
			"name": "pri",
			"required": true,
			"description": "Message Priority",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "Hostname",
			"name": "hostname",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "hostname",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "Message",
			"name": "message",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "message",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "Separator",
			"name": "separator",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "separator",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "Sequence",
			"name": "sequence",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "sequence",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "Timestamp",
			"name": "timestamp",
			"type": "string",
			"default": "",
			"routing": {
				"send": {
					"property": "timestamp",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Send"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/syslog/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SYSLOG configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the SYSLOG configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the SYSLOG configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Config"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/syslog/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SYSLOG tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the SYSLOG tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Trace"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/syslog/set/{attr}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Attr"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the SYSLOG tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Attr"
					]
				}
			}
		},
		{
			"displayName": "Attr",
			"name": "attr",
			"required": true,
			"description": "Attribute",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Attr"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Attr"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Set Attr"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/syslog/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Stats Hdr"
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
						"SYSLOG"
					],
					"operation": [
						"Protocol Syslog Get Stats Hdr"
					]
				}
			}
		},
];
