import type { INodeProperties } from 'n8n-workflow';

export const mqttDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					]
				}
			},
			"options": [
				{
					"name": "Protocol Mqtt Client Get Protstate",
					"value": "Protocol Mqtt Client Get Protstate",
					"action": "Show the agent's MQTT TCP connection state",
					"description": "0 - stopped, 2 - disconnected, 3 - connecting, 4 - connected, 5 - waiting for CONNACK, 6 - waiting for SUBACK, 7 - CONNACK received, in steady state",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/get/protstate"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Get State",
					"value": "Protocol Mqtt Client Get State",
					"action": "Show the agent's MQTT state",
					"description": "0 means stopped, 1 means running",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/get/state"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Message Card",
					"value": "Protocol Mqtt Client Message Card",
					"action": "Show the agent's current messages' cardinality",
					"description": "0 or more",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/message/card"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Message Get",
					"value": "Protocol Mqtt Client Message Get",
					"action": "Show the agent's message attributes",
					"description": "Attribute can be topic, interval, count, sent , pre, post, properties(list of PUBLISH properties), properties.i (i-th PUBLISH property), properties.PROP-NAME (PUBLISH property with name PROP-NAME)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/message/get/{{$parameter[\"msgNum\"]}}/{{$parameter[\"attr\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Message Set",
					"value": "Protocol Mqtt Client Message Set",
					"action": "Set the agent's message attributes",
					"description": "Attribute can not be sent or properties . Use set/{msgNum}/count/{value} together with get/{msgNum}/count to throttle the outgoing MQTT message to the broker.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/message/set/{{$parameter[\"msgNum\"]}}/{{$parameter[\"attr\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Resubscribe",
					"value": "Protocol Mqtt Client Resubscribe",
					"action": "Restart receiving messages from a subcription of the agent",
					"description": "Restarts a subscription",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/resubscribe/{{$parameter[\"subNum\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Runtime Abort",
					"value": "Protocol Mqtt Client Runtime Abort",
					"action": "Abort agent's MQTT TCP session without sending DISCONNECT command",
					"description": "Abort a connection",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/runtime/abort"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Runtime Connect",
					"value": "Protocol Mqtt Client Runtime Connect",
					"action": "Start agent's MQTT TCP session",
					"description": "Start a connection",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/runtime/connect"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Runtime Disconnect",
					"value": "Protocol Mqtt Client Runtime Disconnect",
					"action": "Disconnect agent's MQTT TCP session by sending DISCONNECT command",
					"description": "Graceful disconnect",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/runtime/disconnect"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Broker",
					"value": "Protocol Mqtt Client Set Broker",
					"action": "Set the agent's MQTT TCP connection target broker",
					"description": "Broker IP address",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/broker/{{$parameter[\"brokerAddr\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Cleansession",
					"value": "Protocol Mqtt Client Set Cleansession",
					"action": "Set the agent's MQTT session",
					"description": "1 for clean session , 0 not",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/cleansession/{{$parameter[\"cleanOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Clientid",
					"value": "Protocol Mqtt Client Set Clientid",
					"action": "Set the agent's MQTT client ID",
					"description": "MQTT client ID",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/clientid/{{$parameter[\"clientID\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Keepalive",
					"value": "Protocol Mqtt Client Set Keepalive",
					"action": "Set the agent's MQTT TCP keepalive",
					"description": "Keep alive the TCP connection",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/keepalive/{{$parameter[\"aliveTime\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set On Disconnect",
					"value": "Protocol Mqtt Client Set On Disconnect",
					"action": "Set the agent's MQTT disconnection action",
					"description": "Action to take when MQTT session is disconnected",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/on_disconnect/{{$parameter[\"action\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Password",
					"value": "Protocol Mqtt Client Set Password",
					"action": "Set the agent's MQTT client password",
					"description": "Client password",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/password/{{$parameter[\"password\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Port",
					"value": "Protocol Mqtt Client Set Port",
					"action": "Set the agent's MQTT TCP connection target port",
					"description": "target TCP port",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/port/{{$parameter[\"port\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Username",
					"value": "Protocol Mqtt Client Set Username",
					"action": "Set the agent's MQTT client username",
					"description": "Client username",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/username/{{$parameter[\"username\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Willmsg",
					"value": "Protocol Mqtt Client Set Willmsg",
					"action": "Set the agent's MQTT client's will",
					"description": "Will message",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/willmsg/{{$parameter[\"msg\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Willqos",
					"value": "Protocol Mqtt Client Set Willqos",
					"action": "Set the agent's MQTT will message's QOS field",
					"description": "QOS field",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/willqos/{{$parameter[\"qos\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Willretain",
					"value": "Protocol Mqtt Client Set Willretain",
					"action": "Set the agent's MQTT retained will",
					"description": "Retaining will",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/willretain/{{$parameter[\"retain\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Set Willtopic",
					"value": "Protocol Mqtt Client Set Willtopic",
					"action": "Set the agent's MQTT client will's topic",
					"description": "Will topic for the will message",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/set/willtopic/{{$parameter[\"topic\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Subscribe Card",
					"value": "Protocol Mqtt Client Subscribe Card",
					"action": "Show the agent's current subscriptions' cardinality",
					"description": "0 or more",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/subscribe/card"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Subscribe Get",
					"value": "Protocol Mqtt Client Subscribe Get",
					"action": "Show the agent's subscription attributes",
					"description": "Attribute can be topic, properties(list of SUBSCRIBE properties), properties.i (i-th SUBSCRIBE property), properties.PROP-NAME (SUBSCRIBE property with name PROP-NAME)",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/subscribe/get/{{$parameter[\"subNum\"]}}/{{$parameter[\"attr\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Subscribe Set",
					"value": "Protocol Mqtt Client Subscribe Set",
					"action": "Set the agent's subscribe attributes",
					"description": "Attribute can not be properties .",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/subscribe/set/{{$parameter[\"subNum\"]}}/{{$parameter[\"attr\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Client Unsubscribe",
					"value": "Protocol Mqtt Client Unsubscribe",
					"action": "Stops receiving messages from a subcription of the agent",
					"description": "Stops a subscription",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/client/unsubscribe/{{$parameter[\"subNum\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Get Args",
					"value": "Protocol Mqtt Get Args",
					"action": "Show the agent's MQTT argument structure",
					"description": "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/get/args"
						}
					}
				},
				{
					"name": "Protocol Mqtt Get Config",
					"value": "Protocol Mqtt Get Config",
					"action": "Show the agent's MQTT configuration",
					"description": "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/get/config"
						}
					}
				},
				{
					"name": "Protocol Mqtt Get Statistics",
					"value": "Protocol Mqtt Get Statistics",
					"action": "Show the agent's MQTT statistics",
					"description": "Statistics of fields indicated in the headers",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/get/statistics"
						}
					}
				},
				{
					"name": "Protocol Mqtt Get Trace",
					"value": "Protocol Mqtt Get Trace",
					"action": "Show the agent's MQTT traffic tracing",
					"description": "Trace 1 means enabled, 0 means not",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/get/trace"
						}
					}
				},
				{
					"name": "Protocol Mqtt Set Config",
					"value": "Protocol Mqtt Set Config",
					"action": "Set the agent's MQTT configuration",
					"description": "Agent's MQTT configuration with port,rule,prompt,paging_prompt,userdb,keymap",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/set/config/{{$parameter[\"argument\"]}}/{{$parameter[\"value\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Set Trace",
					"value": "Protocol Mqtt Set Trace",
					"action": "Set the agent's MQTT traffic tracing",
					"description": "1 to enable, 0 to disable",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/agent/{{$parameter[\"agentNum\"]}}/protocol/msg/mqtt/set/trace/{{$parameter[\"enableOrNot\"]}}"
						}
					}
				},
				{
					"name": "Protocol Mqtt Get Stats Hdr",
					"value": "Protocol Mqtt Get Stats Hdr",
					"action": "Show the MQTT statistics headers",
					"description": "The headers of statistics fields",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/protocol/msg/mqtt/get/stats_hdr"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/client/get/protstate",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Get Protstate"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Get Protstate"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Get Protstate"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/client/get/state",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Get State"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Get State"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Get State"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/client/message/card",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Card"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT message state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Card"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Card"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/client/message/get/{msgNum}/{attr}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Get"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Get"
					]
				}
			}
		},
		{
			"displayName": "Msg Num",
			"name": "msgNum",
			"required": true,
			"description": "Message Number",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Get"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Get"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Get"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/message/set/{msgNum}/{attr}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Set"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Set"
					]
				}
			}
		},
		{
			"displayName": "Msg Num",
			"name": "msgNum",
			"required": true,
			"description": "Message Number",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Set"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Set"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Set"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Message Set"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/resubscribe/{subNum}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Resubscribe"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to change MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Resubscribe"
					]
				}
			}
		},
		{
			"displayName": "Sub Num",
			"name": "subNum",
			"required": true,
			"description": "Subscription Number",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Resubscribe"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Resubscribe"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/runtime/abort",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Abort"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT behavior",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Abort"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Abort"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/runtime/connect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Connect"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT behavior",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Connect"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Connect"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/runtime/disconnect",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Disconnect"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT behavior",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Disconnect"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Runtime Disconnect"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/broker/{brokerAddr}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Broker"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Broker"
					]
				}
			}
		},
		{
			"displayName": "Broker Addr",
			"name": "brokerAddr",
			"required": true,
			"description": "Broker address",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Broker"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Broker"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/cleansession/{cleanOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Cleansession"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Cleansession"
					]
				}
			}
		},
		{
			"displayName": "Clean Or Not",
			"name": "cleanOrNot",
			"required": true,
			"description": "Clean session",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Cleansession"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Cleansession"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/clientid/{clientID}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Clientid"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Clientid"
					]
				}
			}
		},
		{
			"displayName": "Client ID",
			"name": "clientID",
			"required": true,
			"description": "Client ID",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Clientid"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Clientid"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/keepalive/{aliveTime}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Keepalive"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Keepalive"
					]
				}
			}
		},
		{
			"displayName": "Alive Time",
			"name": "aliveTime",
			"required": true,
			"description": "period to send keepalive messages",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Keepalive"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Keepalive"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/on_disconnect/{action}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set On Disconnect"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set On Disconnect"
					]
				}
			}
		},
		{
			"displayName": "Action",
			"name": "action",
			"required": true,
			"description": "Action to take",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set On Disconnect"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set On Disconnect"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/password/{password}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Password"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Password"
					]
				}
			}
		},
		{
			"displayName": "Password",
			"name": "password",
			"required": true,
			"description": "Password",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Password"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Password"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/port/{port}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Port"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Port"
					]
				}
			}
		},
		{
			"displayName": "Port",
			"name": "port",
			"required": true,
			"description": "TCP port",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Port"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Port"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/username/{username}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Username"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Username"
					]
				}
			}
		},
		{
			"displayName": "Username",
			"name": "username",
			"required": true,
			"description": "User name",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Username"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Username"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willmsg/{msg}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willmsg"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willmsg"
					]
				}
			}
		},
		{
			"displayName": "Msg",
			"name": "msg",
			"required": true,
			"description": "Will message",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willmsg"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willmsg"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willqos/{qos}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willqos"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willqos"
					]
				}
			}
		},
		{
			"displayName": "Qos",
			"name": "qos",
			"required": true,
			"description": "Quality of service field",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willqos"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willqos"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willretain/{retain}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willretain"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willretain"
					]
				}
			}
		},
		{
			"displayName": "Retain",
			"name": "retain",
			"required": true,
			"description": "Retaining will",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willretain"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willretain"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/set/willtopic/{topic}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willtopic"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set MQTT config",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willtopic"
					]
				}
			}
		},
		{
			"displayName": "Topic",
			"name": "topic",
			"required": true,
			"description": "topic",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willtopic"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Set Willtopic"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/client/subscribe/card",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Card"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT subscription state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Card"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Card"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/client/subscribe/get/{subNum}/{attr}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Get"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Get"
					]
				}
			}
		},
		{
			"displayName": "Sub Num",
			"name": "subNum",
			"required": true,
			"description": "Subscribe Number",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Get"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Get"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Get"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/subscribe/set/{subNum}/{attr}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Set"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Set"
					]
				}
			}
		},
		{
			"displayName": "Sub Num",
			"name": "subNum",
			"required": true,
			"description": "Subscribe Number",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Set"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Set"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Set"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Subscribe Set"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/client/unsubscribe/{subNum}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Unsubscribe"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to change MQTT state",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Unsubscribe"
					]
				}
			}
		},
		{
			"displayName": "Sub Num",
			"name": "subNum",
			"required": true,
			"description": "Subscription Number",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Unsubscribe"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Client Unsubscribe"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/get/args",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Args"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the MQTT argument structure",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Args"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Args"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/get/config",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show the MQTT configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Config"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Config"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/get/statistics",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show MQTT statistics",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Statistics"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/agent/{agentNum}/protocol/msg/mqtt/get/trace",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to show whether MQTT tracing is enabled",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Trace"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Trace"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/set/config/{argument}/{value}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Config"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the MQTT configuration",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Config"
					]
				}
			}
		},
		{
			"displayName": "Argument",
			"name": "argument",
			"required": true,
			"description": "Parameter to set the MQTT configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Config"
					]
				}
			}
		},
		{
			"displayName": "Value",
			"name": "value",
			"required": true,
			"description": "Value to set the MQTT configuration",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Config"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Config"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/agent/{agentNum}/protocol/msg/mqtt/set/trace/{enableOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Agent Num",
			"name": "agentNum",
			"required": true,
			"description": "Agent to set the MQTT tracing",
			"default": 0,
			"type": "number",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Trace"
					]
				}
			}
		},
		{
			"displayName": "Enable Or Not",
			"name": "enableOrNot",
			"required": true,
			"description": "Value to set the MQTT tracing",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Trace"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Set Trace"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/protocol/msg/mqtt/get/stats_hdr",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Stats Hdr"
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
						"MQTT"
					],
					"operation": [
						"Protocol Mqtt Get Stats Hdr"
					]
				}
			}
		},
];
