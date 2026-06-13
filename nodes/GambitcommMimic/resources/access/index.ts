import type { INodeProperties } from 'n8n-workflow';

export const accessDescription: INodeProperties[] = [
                {
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					]
				}
			},
			"options": [
				{
					"name": "Access Add",
					"value": "Access Add",
					"action": "Adds/Overwrites the user entry in the access control database.",
					"description": "Adds/Overwrites the user entry in the access control database.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/mimic/access/add/{{$parameter[\"user\"]}}/{{$parameter[\"agents\"]}}/{{$parameter[\"mask\"]}}"
						}
					}
				},
				{
					"name": "Access Del",
					"value": "Access Del",
					"action": "Clears a users entry from access control database.",
					"description": "Using '*' for user clears all the users.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/mimic/access/del/{{$parameter[\"user\"]}}"
						}
					}
				},
				{
					"name": "Access Get Acldb",
					"value": "Access Get Acldb",
					"action": "Returns the current access control database in use.",
					"description": "If nothing is specified then this returns \"\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/access/get/acldb"
						}
					}
				},
				{
					"name": "Access Get Admindir",
					"value": "Access Get Admindir",
					"action": "Returns the current admin directory.",
					"description": "If nothing is specified in admin/settings.cfg then returns \"\". If no admin directory is specified then the shared area will be used where needed (e.g. for persistent info, access control data files etc. )",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/access/get/admindir"
						}
					}
				},
				{
					"name": "Access Get Adminuser",
					"value": "Access Get Adminuser",
					"action": "Returns the current administrator.",
					"description": "If nothing is specified in admin/settings.cfg then returns \"\".",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/access/get/adminuser"
						}
					}
				},
				{
					"name": "Access Get Enabled",
					"value": "Access Get Enabled",
					"action": "Returns the state of access control checking.",
					"description": "0 indicates that it is disabled, 1 indicates it is enabled.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/access/get/enabled"
						}
					}
				},
				{
					"name": "Access List",
					"value": "Access List",
					"action": "Returns an array of entries.",
					"description": "Each entry consists of user, agents (in minimal range representation) and access mask (not used currently).",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/mimic/access/list"
						}
					}
				},
				{
					"name": "Access Load",
					"value": "Access Load",
					"action": "Loads the specified file for access control data.",
					"description": "If filename is not specified then the currently set 'acldb' parameter is used.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/access/load/{{$parameter[\"filename\"]}}"
						}
					}
				},
				{
					"name": "Access Save",
					"value": "Access Save",
					"action": "Saves current access control data in specified file.",
					"description": "If filename is not specified then the currently set 'acldb' parameter is used.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/access/save/{{$parameter[\"filename\"]}}"
						}
					}
				},
				{
					"name": "Access Set Acldb",
					"value": "Access Set Acldb",
					"action": "Allows setting the name of the current access control database.",
					"description": "This will be used for subsequent load and save operations.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/access/set/acldb/{{$parameter[\"databaseName\"]}}"
						}
					}
				},
				{
					"name": "Access Set Enabled",
					"value": "Access Set Enabled",
					"action": "Allows the user to enable/disable the access control check.",
					"description": "0 indicates disabled, 1 indicates enabled.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/mimic/access/set/enabled/{{$parameter[\"enabledOrNot\"]}}"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /mimic/access/add/{user}/{agents}/{mask}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Add"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"required": true,
			"description": "Username of the simulator hosting system",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Add"
					]
				}
			}
		},
		{
			"displayName": "Agents",
			"name": "agents",
			"required": true,
			"description": "Agent range in minimal range representation",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Add"
					]
				}
			}
		},
		{
			"displayName": "Mask",
			"name": "mask",
			"required": true,
			"description": "Currently not used",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Add"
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
						"Access"
					],
					"operation": [
						"Access Add"
					]
				}
			}
		},
		{
			"displayName": "DELETE /mimic/access/del/{user}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Del"
					]
				}
			}
		},
		{
			"displayName": "User",
			"name": "user",
			"required": true,
			"description": "username of the simulator hosting system",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Del"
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
						"Access"
					],
					"operation": [
						"Access Del"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/access/get/acldb",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Get Acldb"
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
						"Access"
					],
					"operation": [
						"Access Get Acldb"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/access/get/admindir",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Get Admindir"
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
						"Access"
					],
					"operation": [
						"Access Get Admindir"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/access/get/adminuser",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Get Adminuser"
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
						"Access"
					],
					"operation": [
						"Access Get Adminuser"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/access/get/enabled",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Get Enabled"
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
						"Access"
					],
					"operation": [
						"Access Get Enabled"
					]
				}
			}
		},
		{
			"displayName": "GET /mimic/access/list",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access List"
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
						"Access"
					],
					"operation": [
						"Access List"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/access/load/{filename}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Load"
					]
				}
			}
		},
		{
			"displayName": "Filename",
			"name": "filename",
			"required": true,
			"description": "Filename to load",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Load"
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
						"Access"
					],
					"operation": [
						"Access Load"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/access/save/{filename}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Save"
					]
				}
			}
		},
		{
			"displayName": "Filename",
			"name": "filename",
			"required": true,
			"description": "Filename to save",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Save"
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
						"Access"
					],
					"operation": [
						"Access Save"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/access/set/acldb/{databaseName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Set Acldb"
					]
				}
			}
		},
		{
			"displayName": "Database Name",
			"name": "databaseName",
			"required": true,
			"description": "Database name to use",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Set Acldb"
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
						"Access"
					],
					"operation": [
						"Access Set Acldb"
					]
				}
			}
		},
		{
			"displayName": "PUT /mimic/access/set/enabled/{enabledOrNot}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Set Enabled"
					]
				}
			}
		},
		{
			"displayName": "Enabled Or Not",
			"name": "enabledOrNot",
			"required": true,
			"description": "indicator",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Access"
					],
					"operation": [
						"Access Set Enabled"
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
						"Access"
					],
					"operation": [
						"Access Set Enabled"
					]
				}
			}
		},
];
