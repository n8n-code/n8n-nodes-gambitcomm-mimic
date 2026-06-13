import type { INodeProperties } from 'n8n-workflow';

export const netflowDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Netflow Change Dfs",
					"value": "Protocol Netflow Change Dfs",
					"action": "Change NETFLOW data export interval",
					"description": "Interval in msec .",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/flow/change/dfs_interval/{{$parameter[\"interval\"]}}"
						}
					}
				},
				{
					"name": "Protocol Netflow Change Tfs",
					"value": "Protocol Netflow Change Tfs",
					"action": "Change NETFLOW template export interval",
					"description": "Interval in msec .",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/flow/change/tfs_interval/{{$parameter[\"interval\"]}}"
						}
					}
				},
				{
					"name": "Protocol Netflow Change Attr",
					"value": "Protocol Netflow Change Attr",
					"action": "Change NETFLOW export attributes",
					"description": "Change attributes",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/flow/change/{{$parameter[\"flowset-uid\"]}}/{{$parameter[\"field-num\"]}}/{{$parameter[\"attr\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Netflow List",
					"value": "Protocol Netflow List",
					"action": "Show list of NETFLOW exports",
					"description": "Show list of NETFLOW exports",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/flow/list"
						}
					}
				},
				{
					"name": "Protocol Netflow Get Args",
					"value": "Protocol Netflow Get Args",
					"action": "Show the agent's NETFLOW argument structure",
					"description": "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/get/args"
						}
					}
				},
				{
					"name": "Protocol Netflow Get Config",
					"value": "Protocol Netflow Get Config",
					"action": "Show the agent's NETFLOW configuration",
					"description": "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/get/config"
						}
					}
				},
				{
					"name": "Protocol Netflow Get Statistics",
					"value": "Protocol Netflow Get Statistics",
					"action": "Show the agent's NETFLOW statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Netflow Get Trace",
					"value": "Protocol Netflow Get Trace",
					"action": "Show the agent's NETFLOW traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/get/trace"
						}
					}
				},
				{
					"name": "Protocol Netflow Halt",
					"value": "Protocol Netflow Halt",
					"action": "Halt NETFLOW traffic",
					"description": "Halt NETFLOW traffic",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/halt"
						}
					}
				},
				{
					"name": "Protocol Netflow Reload",
					"value": "Protocol Netflow Reload",
					"action": "Reload NETFLOW configuration before resuming traffic",
					"description": "Reload NETFLOW configuration before resuming traffic",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/reload"
						}
					}
				},
				{
					"name": "Protocol Netflow Resume",
					"value": "Protocol Netflow Resume",
					"action": "Resuming traffic",
					"description": "Resuming traffic",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/resume"
						}
					}
				},
				{
					"name": "Protocol Netflow Set Collector",
					"value": "Protocol Netflow Set Collector",
					"action": "Swap NETFLOW collector",
					"description": "Allow changing collector without stopping agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/set/collector/{{$parameter[\"collectorIP\"]}}"
						}
					}
				},
				{
					"name": "Protocol Netflow Set Config",
					"value": "Protocol Netflow Set Config",
					"action": "Set the agent's NETFLOW configuration",
					"description": "Agent's NETFLOW configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Netflow Set File Name",
					"value": "Protocol Netflow Set File Name",
					"action": "Swap NETFLOW configuration file",
					"description": "Allow reloading the configuration file for an agent without stopping agent",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/set/filename/{{$parameter[\"fileName\"]}}"
						}
					}
				},
				{
					"name": "Protocol Netflow Set Trace",
					"value": "Protocol Netflow Set Trace",
					"action": "Set the agent's NETFLOW traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/netflow/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Netflow Get Stats Hdr",
					"value": "Protocol Netflow Get Stats Hdr",
					"action": "Show the NETFLOW statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/netflow/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/flow/change/dfs_interval/{interval}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Dfs"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Dfs"
					]
				}
			}
		},
		{
			"displayName": "Interval",
			"name": "interval",
			"required": true,
			"description": "NETFLOW export interval",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Dfs"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Dfs"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/flow/change/tfs_interval/{interval}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Tfs"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Tfs"
					]
				}
			}
		},
		{
			"displayName": "Interval",
			"name": "interval",
			"required": true,
			"description": "NETFLOW export interval",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Tfs"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Tfs"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/flow/change/{flowset-uid}/{field-num}/{attr}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Attr"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Attr"
					]
				}
			}
		},
		{
			"displayName": "Flowset Uid",
			"name": "flowset-uid",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Attr"
					]
				}
			}
		},
		{
			"displayName": "Field Num",
			"name": "field-num",
			"required": true,
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Attr"
					]
				}
			}
		},
		{
			"displayName": "Attr",
			"name": "attr",
			"required": true,
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Attr"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Attr"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Change Attr"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/netflow/flow/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow List"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show NETFLOW statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow List"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow List"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/netflow/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the NETFLOW argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Args"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/netflow/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the NETFLOW configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Config"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/netflow/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show NETFLOW statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Statistics"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/netflow/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether NETFLOW tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Trace"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/halt",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Halt"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Halt"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Halt"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/reload",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Reload"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Reload"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Reload"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/resume",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Resume"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Resume"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Resume"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/set/collector/{collectorIP}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Collector"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Collector"
					]
				}
			}
		},
		{
			"displayName": "Collector IP",
			"name": "collectorIP",
			"required": true,
			"description": "file name to load config",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Collector"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Collector"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the NETFLOW configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the NETFLOW configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Config"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/set/filename/{fileName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set File Name"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set File Name"
					]
				}
			}
		},
		{
			"displayName": "File Name",
			"name": "fileName",
			"required": true,
			"description": "file name to load config",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set File Name"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set File Name"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/netflow/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the NETFLOW tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the NETFLOW tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Trace"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/netflow/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Stats Hdr"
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
						"NETFLOW"
					],
					"operation": [
						"Protocol Netflow Get Stats Hdr"
					]
				}
			}
		},
];
