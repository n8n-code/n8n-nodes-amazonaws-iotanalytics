import type { INodeProperties } from 'n8n-workflow';

export const defaultDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					]
				}
			},
			"options": [
				{
					"name": "Batch Put Message",
					"value": "Batch Put Message",
					"action": "Batch Put Message",
					"description": "Sends messages to a channel.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/messages/batch"
						}
					}
				},
				{
					"name": "Cancel Pipeline Reprocessing",
					"value": "Cancel Pipeline Reprocessing",
					"action": "Cancel Pipeline Reprocessing",
					"description": "Cancels the reprocessing of data through the pipeline.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/pipelines/{{$parameter[\"pipelineName\"]}}/reprocessing/{{$parameter[\"reprocessingId\"]}}"
						}
					}
				},
				{
					"name": "Create Channel",
					"value": "Create Channel",
					"action": "Create Channel",
					"description": "Used to create a channel. A channel collects data from an MQTT topic and archives the raw, unprocessed messages before publishing the data to a pipeline.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/channels"
						}
					}
				},
				{
					"name": "List Channels",
					"value": "List Channels",
					"action": "List Channels",
					"description": "Retrieves a list of channels.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/channels"
						}
					}
				},
				{
					"name": "Create Dataset",
					"value": "Create Dataset",
					"action": "Create Dataset",
					"description": "Used to create a dataset. A dataset stores data retrieved from a data store by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application). This operation creates the skeleton of a dataset. The dataset can be populated manually by calling <code>CreateDatasetContent</code> or automatically according to a trigger you specify.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/datasets"
						}
					}
				},
				{
					"name": "List Datasets",
					"value": "List Datasets",
					"action": "List Datasets",
					"description": "Retrieves information about datasets.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/datasets"
						}
					}
				},
				{
					"name": "Create Dataset Content",
					"value": "Create Dataset Content",
					"action": "Create Dataset Content",
					"description": "Creates the content of a dataset by applying a <code>queryAction</code> (a SQL query) or a <code>containerAction</code> (executing a containerized application).",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/datasets/{{$parameter[\"datasetName\"]}}/content"
						}
					}
				},
				{
					"name": "Delete Dataset Content",
					"value": "Delete Dataset Content",
					"action": "Delete Dataset Content",
					"description": "Deletes the content of the specified dataset.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/datasets/{{$parameter[\"datasetName\"]}}/content"
						}
					}
				},
				{
					"name": "Get Dataset Content",
					"value": "Get Dataset Content",
					"action": "Get Dataset Content",
					"description": "Retrieves the contents of a dataset as presigned URIs.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/datasets/{{$parameter[\"datasetName\"]}}/content"
						}
					}
				},
				{
					"name": "Create Datastore",
					"value": "Create Datastore",
					"action": "Create Datastore",
					"description": "Creates a data store, which is a repository for messages.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/datastores"
						}
					}
				},
				{
					"name": "List Datastores",
					"value": "List Datastores",
					"action": "List Datastores",
					"description": "Retrieves a list of data stores.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/datastores"
						}
					}
				},
				{
					"name": "Create Pipeline",
					"value": "Create Pipeline",
					"action": "Create Pipeline",
					"description": "Creates a pipeline. A pipeline consumes messages from a channel and allows you to process the messages before storing them in a data store. You must specify both a <code>channel</code> and a <code>datastore</code> activity and, optionally, as many as 23 additional activities in the <code>pipelineActivities</code> array.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/pipelines"
						}
					}
				},
				{
					"name": "List Pipelines",
					"value": "List Pipelines",
					"action": "List Pipelines",
					"description": "Retrieves a list of pipelines.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pipelines"
						}
					}
				},
				{
					"name": "Delete Channel",
					"value": "Delete Channel",
					"action": "Delete Channel",
					"description": "Deletes the specified channel.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/channels/{{$parameter[\"channelName\"]}}"
						}
					}
				},
				{
					"name": "Describe Channel",
					"value": "Describe Channel",
					"action": "Describe Channel",
					"description": "Retrieves information about a channel.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/channels/{{$parameter[\"channelName\"]}}"
						}
					}
				},
				{
					"name": "Update Channel",
					"value": "Update Channel",
					"action": "Update Channel",
					"description": "Used to update the settings of a channel.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/channels/{{$parameter[\"channelName\"]}}"
						}
					}
				},
				{
					"name": "Delete Dataset",
					"value": "Delete Dataset",
					"action": "Delete Dataset",
					"description": "<p>Deletes the specified dataset.</p> <p>You do not have to delete the content of the dataset before you perform this operation.</p>",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/datasets/{{$parameter[\"datasetName\"]}}"
						}
					}
				},
				{
					"name": "Describe Dataset",
					"value": "Describe Dataset",
					"action": "Describe Dataset",
					"description": "Retrieves information about a dataset.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/datasets/{{$parameter[\"datasetName\"]}}"
						}
					}
				},
				{
					"name": "Update Dataset",
					"value": "Update Dataset",
					"action": "Update Dataset",
					"description": "Updates the settings of a dataset.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/datasets/{{$parameter[\"datasetName\"]}}"
						}
					}
				},
				{
					"name": "Delete Datastore",
					"value": "Delete Datastore",
					"action": "Delete Datastore",
					"description": "Deletes the specified data store.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/datastores/{{$parameter[\"datastoreName\"]}}"
						}
					}
				},
				{
					"name": "Describe Datastore",
					"value": "Describe Datastore",
					"action": "Describe Datastore",
					"description": "Retrieves information about a data store.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/datastores/{{$parameter[\"datastoreName\"]}}"
						}
					}
				},
				{
					"name": "Update Datastore",
					"value": "Update Datastore",
					"action": "Update Datastore",
					"description": "Used to update the settings of a data store.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/datastores/{{$parameter[\"datastoreName\"]}}"
						}
					}
				},
				{
					"name": "Delete Pipeline",
					"value": "Delete Pipeline",
					"action": "Delete Pipeline",
					"description": "Deletes the specified pipeline.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/pipelines/{{$parameter[\"pipelineName\"]}}"
						}
					}
				},
				{
					"name": "Describe Pipeline",
					"value": "Describe Pipeline",
					"action": "Describe Pipeline",
					"description": "Retrieves information about a pipeline.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/pipelines/{{$parameter[\"pipelineName\"]}}"
						}
					}
				},
				{
					"name": "Update Pipeline",
					"value": "Update Pipeline",
					"action": "Update Pipeline",
					"description": "Updates the settings of a pipeline. You must specify both a <code>channel</code> and a <code>datastore</code> activity and, optionally, as many as 23 additional activities in the <code>pipelineActivities</code> array.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/pipelines/{{$parameter[\"pipelineName\"]}}"
						}
					}
				},
				{
					"name": "Describe Logging Options",
					"value": "Describe Logging Options",
					"action": "Describe Logging Options",
					"description": "Retrieves the current settings of the IoT Analytics logging options.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/logging"
						}
					}
				},
				{
					"name": "Put Logging Options",
					"value": "Put Logging Options",
					"action": "Put Logging Options",
					"description": "<p>Sets or updates the IoT Analytics logging options.</p> <p>If you update the value of any <code>loggingOptions</code> field, it takes up to one minute for the change to take effect. Also, if you change the policy attached to the role you specified in the <code>roleArn</code> field (for example, to correct an invalid policy), it takes up to five minutes for that change to take effect. </p>",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/logging"
						}
					}
				},
				{
					"name": "List Dataset Contents",
					"value": "List Dataset Contents",
					"action": "List Dataset Contents",
					"description": "Lists information about dataset contents that have been created.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/datasets/{{$parameter[\"datasetName\"]}}/contents"
						}
					}
				},
				{
					"name": "List Tags For Resource",
					"value": "List Tags For Resource",
					"action": "List Tags For Resource",
					"description": "Lists the tags (metadata) that you have assigned to the resource.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/tags#resourceArn"
						}
					}
				},
				{
					"name": "Tag Resource",
					"value": "Tag Resource",
					"action": "Tag Resource",
					"description": "Adds to or modifies the tags of the given resource. Tags are metadata that can be used to manage a resource.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/tags#resourceArn"
						}
					}
				},
				{
					"name": "Run Pipeline Activity",
					"value": "Run Pipeline Activity",
					"action": "Run Pipeline Activity",
					"description": "Simulates the results of running a pipeline activity on a message payload.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/pipelineactivities/run"
						}
					}
				},
				{
					"name": "Sample Channel Data",
					"value": "Sample Channel Data",
					"action": "Sample Channel Data",
					"description": "Retrieves a sample of messages from the specified channel ingested during the specified timeframe. Up to 10 messages can be retrieved.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/channels/{{$parameter[\"channelName\"]}}/sample"
						}
					}
				},
				{
					"name": "Start Pipeline Reprocessing",
					"value": "Start Pipeline Reprocessing",
					"action": "Start Pipeline Reprocessing",
					"description": "Starts the reprocessing of raw message data through the pipeline.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/pipelines/{{$parameter[\"pipelineName\"]}}/reprocessing"
						}
					}
				},
				{
					"name": "Untag Resource",
					"value": "Untag Resource",
					"action": "Untag Resource",
					"description": "Removes the given tags (metadata) from the resource.",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/tags#resourceArn&tagKeys"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /messages/batch",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Put Message"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel Name",
			"name": "channelName",
			"type": "string",
			"default": "",
			"description": "The name of the channel where the messages are sent.",
			"routing": {
				"send": {
					"property": "channelName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Put Message"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Messages",
			"name": "messages",
			"type": "json",
			"default": "[\n  {\n    \"payload\": {}\n  }\n]",
			"description": "<p>The list of messages to be sent. Each message has the format: { \"messageId\": \"string\", \"payload\": \"string\"}.</p> <p>The field names of message payloads (data) that you send to IoT Analytics:</p> <ul> <li> <p>Must contain only alphanumeric characters and undescores (_). No other special characters are allowed.</p> </li> <li> <p>Must begin with an alphabetic character or single underscore (_).</p> </li> <li> <p>Cannot contain hyphens (-).</p> </li> <li> <p>In regular expression terms: \"^[A-Za-z_]([A-Za-z0-9]*|[A-Za-z0-9][A-Za-z0-9_]*)$\". </p> </li> <li> <p>Cannot be more than 255 characters.</p> </li> <li> <p>Are case insensitive. (Fields named foo and FOO in the same payload are considered duplicates.)</p> </li> </ul> <p>For example, {\"temp_01\": 29} or {\"_temp_01\": 29} are valid, but {\"temp-01\": 29}, {\"01_temp\": 29} or {\"__temp_01\": 29} are invalid in message payloads. </p>",
			"routing": {
				"send": {
					"property": "messages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Put Message"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Batch Put Message"
					]
				}
			}
		},
		{
			"displayName": "DELETE /pipelines/{pipelineName}/reprocessing/{reprocessingId}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "Pipeline Name",
			"name": "pipelineName",
			"required": true,
			"description": "The name of pipeline for which data reprocessing is canceled.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "Reprocessing ID",
			"name": "reprocessingId",
			"required": true,
			"description": "The ID of the reprocessing task (returned by <code>StartPipelineReprocessing</code>).",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Cancel Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "POST /channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Channel Name",
			"name": "channelName",
			"type": "string",
			"default": "",
			"description": "The name of the channel.",
			"routing": {
				"send": {
					"property": "channelName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Storage",
			"name": "channelStorage",
			"type": "json",
			"default": "{\n  \"serviceManagedS3\": {},\n  \"customerManagedS3\": {}\n}",
			"description": "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
			"routing": {
				"send": {
					"property": "channelStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Retention Period",
			"name": "retentionPeriod",
			"type": "json",
			"default": "{\n  \"numberOfDays\": {}\n}",
			"description": "How long, in days, message data is kept.",
			"routing": {
				"send": {
					"property": "retentionPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "Metadata which can be used to manage the channel.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /channels",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "<p>The maximum number of results to return in this request.</p> <p>The default value is 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Channels"
					]
				}
			}
		},
		{
			"displayName": "POST /datasets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Dataset Name",
			"name": "datasetName",
			"type": "string",
			"default": "",
			"description": "The name of the dataset.",
			"routing": {
				"send": {
					"property": "datasetName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Actions",
			"name": "actions",
			"type": "json",
			"default": "[\n  {\n    \"queryAction\": {},\n    \"containerAction\": {}\n  }\n]",
			"description": "A list of actions that create the dataset contents.",
			"routing": {
				"send": {
					"property": "actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "Triggers",
			"name": "triggers",
			"type": "json",
			"default": "[\n  {\n    \"schedule\": {\n      \"expression\": {}\n    },\n    \"dataset\": {}\n  }\n]",
			"description": "A list of triggers. A trigger causes dataset contents to be populated at a specified time interval or when another dataset's contents are created. The list of triggers can be empty or contain up to five <code>DataSetTrigger</code> objects.",
			"routing": {
				"send": {
					"property": "triggers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "Content Delivery Rules",
			"name": "contentDeliveryRules",
			"type": "json",
			"default": "[\n  {\n    \"destination\": {}\n  }\n]",
			"description": "When dataset contents are created, they are delivered to destinations specified here.",
			"routing": {
				"send": {
					"property": "contentDeliveryRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "Retention Period",
			"name": "retentionPeriod",
			"type": "json",
			"default": "{\n  \"numberOfDays\": {}\n}",
			"description": "How long, in days, message data is kept.",
			"routing": {
				"send": {
					"property": "retentionPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "Versioning Configuration",
			"name": "versioningConfiguration",
			"type": "json",
			"default": "{\n  \"maxVersions\": {}\n}",
			"description": "Information about the versioning of dataset contents.",
			"routing": {
				"send": {
					"property": "versioningConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "Metadata which can be used to manage the dataset.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "Late Data Rules",
			"name": "lateDataRules",
			"type": "json",
			"default": "[\n  {\n    \"ruleConfiguration\": {}\n  }\n]",
			"description": "A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href=\"https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html\">DeltaTimer</a> filter.",
			"routing": {
				"send": {
					"property": "lateDataRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset"
					]
				}
			}
		},
		{
			"displayName": "GET /datasets",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datasets"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datasets"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "<p>The maximum number of results to return in this request.</p> <p>The default value is 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datasets"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datasets"
					]
				}
			}
		},
		{
			"displayName": "POST /datasets/{datasetName}/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Dataset Name",
			"name": "datasetName",
			"required": true,
			"description": "The name of the dataset.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Version ID",
			"name": "versionId",
			"type": "string",
			"default": "",
			"description": "The version ID of the dataset content. To specify <code>versionId</code> for a dataset content, the dataset must use a <a href=\"https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html\">DeltaTimer</a> filter.",
			"routing": {
				"send": {
					"property": "versionId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "DELETE /datasets/{datasetName}/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Dataset Name",
			"name": "datasetName",
			"required": true,
			"description": "The name of the dataset whose content is deleted.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Version ID",
			"name": "versionId",
			"description": "The version of the dataset whose content is deleted. You can also use the strings \"$LATEST\" or \"$LATEST_SUCCEEDED\" to delete the latest or latest successfully completed data set. If not specified, \"$LATEST_SUCCEEDED\" is the default.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "versionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "GET /datasets/{datasetName}/content",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Dataset Name",
			"name": "datasetName",
			"required": true,
			"description": "The name of the dataset whose contents are retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Version ID",
			"name": "versionId",
			"description": "The version of the dataset whose contents are retrieved. You can also use the strings \"$LATEST\" or \"$LATEST_SUCCEEDED\" to retrieve the contents of the latest or latest successfully completed dataset. If not specified, \"$LATEST_SUCCEEDED\" is the default.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "versionId",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Get Dataset Content"
					]
				}
			}
		},
		{
			"displayName": "POST /datastores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Datastore Name",
			"name": "datastoreName",
			"type": "string",
			"default": "",
			"description": "The name of the data store.",
			"routing": {
				"send": {
					"property": "datastoreName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore Storage",
			"name": "datastoreStorage",
			"type": "json",
			"default": "{\n  \"serviceManagedS3\": {},\n  \"customerManagedS3\": {},\n  \"iotSiteWiseMultiLayerStorage\": {}\n}",
			"description": "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
			"routing": {
				"send": {
					"property": "datastoreStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"displayName": "Retention Period",
			"name": "retentionPeriod",
			"type": "json",
			"default": "{\n  \"numberOfDays\": {}\n}",
			"description": "How long, in days, message data is kept.",
			"routing": {
				"send": {
					"property": "retentionPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "Metadata which can be used to manage the data store.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"displayName": "File Format Configuration",
			"name": "fileFormatConfiguration",
			"type": "json",
			"default": "{\n  \"jsonConfiguration\": {},\n  \"parquetConfiguration\": {}\n}",
			"description": "<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href=\"https://parquet.apache.org/\">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can't change the file format after you create the data store.</p>",
			"routing": {
				"send": {
					"property": "fileFormatConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore Partitions",
			"name": "datastorePartitions",
			"type": "json",
			"default": "{\n  \"partitions\": [\n    {\n      \"attributePartition\": {},\n      \"timestampPartition\": {}\n    }\n  ]\n}",
			"description": " Contains information about the partition dimensions in a data store. ",
			"routing": {
				"send": {
					"property": "datastorePartitions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Datastore"
					]
				}
			}
		},
		{
			"displayName": "GET /datastores",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datastores"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datastores"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "<p>The maximum number of results to return in this request.</p> <p>The default value is 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datastores"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Datastores"
					]
				}
			}
		},
		{
			"displayName": "POST /pipelines",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pipeline Name",
			"name": "pipelineName",
			"type": "string",
			"default": "",
			"description": "The name of the pipeline.",
			"routing": {
				"send": {
					"property": "pipelineName",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pipeline Activities",
			"name": "pipelineActivities",
			"type": "json",
			"default": "[\n  {\n    \"channel\": {\n      \"name\": {},\n      \"channelName\": {},\n      \"next\": {}\n    },\n    \"lambda\": {},\n    \"datastore\": {},\n    \"addAttributes\": {},\n    \"removeAttributes\": {},\n    \"selectAttributes\": {},\n    \"filter\": {},\n    \"math\": {},\n    \"deviceRegistryEnrich\": {},\n    \"deviceShadowEnrich\": {}\n  }\n]",
			"description": "<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda unctions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { \"channel\": { ... } }, { \"lambda\": { ... } }, ... ]</code> </p>",
			"routing": {
				"send": {
					"property": "pipelineActivities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "Metadata which can be used to manage the pipeline.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Create Pipeline"
					]
				}
			}
		},
		{
			"displayName": "GET /pipelines",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "<p>The maximum number of results to return in this request.</p> <p>The default value is 100.</p>",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Pipelines"
					]
				}
			}
		},
		{
			"displayName": "DELETE /channels/{channelName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Name",
			"name": "channelName",
			"required": true,
			"description": "The name of the channel to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Channel"
					]
				}
			}
		},
		{
			"displayName": "GET /channels/{channelName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Name",
			"name": "channelName",
			"required": true,
			"description": "The name of the channel whose information is retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Channel"
					]
				}
			}
		},
		{
			"displayName": "Include Statistics",
			"name": "includeStatistics",
			"description": "If true, additional statistical information about the channel is included in the response. This feature can't be used with a channel whose S3 storage is customer-managed.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeStatistics",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Channel"
					]
				}
			}
		},
		{
			"displayName": "PUT /channels/{channelName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Name",
			"name": "channelName",
			"required": true,
			"description": "The name of the channel to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Channel Storage",
			"name": "channelStorage",
			"type": "json",
			"default": "{\n  \"serviceManagedS3\": {},\n  \"customerManagedS3\": {}\n}",
			"description": "Where channel data is stored. You may choose one of <code>serviceManagedS3</code>, <code>customerManagedS3</code> storage. If not specified, the default is <code>serviceManagedS3</code>. This can't be changed after creation of the channel.",
			"routing": {
				"send": {
					"property": "channelStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Retention Period",
			"name": "retentionPeriod",
			"type": "json",
			"default": "{\n  \"numberOfDays\": {}\n}",
			"description": "How long, in days, message data is kept.",
			"routing": {
				"send": {
					"property": "retentionPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Channel"
					]
				}
			}
		},
		{
			"displayName": "DELETE /datasets/{datasetName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dataset"
					]
				}
			}
		},
		{
			"displayName": "Dataset Name",
			"name": "datasetName",
			"required": true,
			"description": "The name of the dataset to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dataset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Dataset"
					]
				}
			}
		},
		{
			"displayName": "GET /datasets/{datasetName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Dataset"
					]
				}
			}
		},
		{
			"displayName": "Dataset Name",
			"name": "datasetName",
			"required": true,
			"description": "The name of the dataset whose information is retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Dataset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Dataset"
					]
				}
			}
		},
		{
			"displayName": "PUT /datasets/{datasetName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "Dataset Name",
			"name": "datasetName",
			"required": true,
			"description": "The name of the dataset to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Actions",
			"name": "actions",
			"type": "json",
			"default": "[\n  {\n    \"queryAction\": {},\n    \"containerAction\": {}\n  }\n]",
			"description": "A list of <code>DatasetAction</code> objects.",
			"routing": {
				"send": {
					"property": "actions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "Triggers",
			"name": "triggers",
			"type": "json",
			"default": "[\n  {\n    \"schedule\": {\n      \"expression\": {}\n    },\n    \"dataset\": {}\n  }\n]",
			"description": "A list of <code>DatasetTrigger</code> objects. The list can be empty or can contain up to five <code>DatasetTrigger</code> objects.",
			"routing": {
				"send": {
					"property": "triggers",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "Content Delivery Rules",
			"name": "contentDeliveryRules",
			"type": "json",
			"default": "[\n  {\n    \"destination\": {}\n  }\n]",
			"description": "When dataset contents are created, they are delivered to destinations specified here.",
			"routing": {
				"send": {
					"property": "contentDeliveryRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "Retention Period",
			"name": "retentionPeriod",
			"type": "json",
			"default": "{\n  \"numberOfDays\": {}\n}",
			"description": "How long, in days, message data is kept.",
			"routing": {
				"send": {
					"property": "retentionPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "Versioning Configuration",
			"name": "versioningConfiguration",
			"type": "json",
			"default": "{\n  \"maxVersions\": {}\n}",
			"description": "Information about the versioning of dataset contents.",
			"routing": {
				"send": {
					"property": "versioningConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "Late Data Rules",
			"name": "lateDataRules",
			"type": "json",
			"default": "[\n  {\n    \"ruleConfiguration\": {}\n  }\n]",
			"description": "A list of data rules that send notifications to CloudWatch, when data arrives late. To specify <code>lateDataRules</code>, the dataset must use a <a href=\"https://docs.aws.amazon.com/iotanalytics/latest/APIReference/API_DeltaTime.html\">DeltaTimer</a> filter.",
			"routing": {
				"send": {
					"property": "lateDataRules",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Dataset"
					]
				}
			}
		},
		{
			"displayName": "DELETE /datastores/{datastoreName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore Name",
			"name": "datastoreName",
			"required": true,
			"description": "The name of the data store to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Datastore"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Datastore"
					]
				}
			}
		},
		{
			"displayName": "GET /datastores/{datastoreName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore Name",
			"name": "datastoreName",
			"required": true,
			"description": "The name of the data store",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Datastore"
					]
				}
			}
		},
		{
			"displayName": "Include Statistics",
			"name": "includeStatistics",
			"description": "If true, additional statistical information about the data store is included in the response. This feature can't be used with a data store whose S3 storage is customer-managed.",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "includeStatistics",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Datastore"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Datastore"
					]
				}
			}
		},
		{
			"displayName": "PUT /datastores/{datastoreName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore Name",
			"name": "datastoreName",
			"required": true,
			"description": "The name of the data store to be updated.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Datastore"
					]
				}
			}
		},
		{
			"displayName": "Retention Period",
			"name": "retentionPeriod",
			"type": "json",
			"default": "{\n  \"numberOfDays\": {}\n}",
			"description": "How long, in days, message data is kept.",
			"routing": {
				"send": {
					"property": "retentionPeriod",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Datastore"
					]
				}
			}
		},
		{
			"displayName": "Datastore Storage",
			"name": "datastoreStorage",
			"type": "json",
			"default": "{\n  \"serviceManagedS3\": {},\n  \"customerManagedS3\": {},\n  \"iotSiteWiseMultiLayerStorage\": {}\n}",
			"description": "Where data in a data store is stored.. You can choose <code>serviceManagedS3</code> storage, <code>customerManagedS3</code> storage, or <code>iotSiteWiseMultiLayerStorage</code> storage. The default is <code>serviceManagedS3</code>. You can't change the choice of Amazon S3 storage after your data store is created. ",
			"routing": {
				"send": {
					"property": "datastoreStorage",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Datastore"
					]
				}
			}
		},
		{
			"displayName": "File Format Configuration",
			"name": "fileFormatConfiguration",
			"type": "json",
			"default": "{\n  \"jsonConfiguration\": {},\n  \"parquetConfiguration\": {}\n}",
			"description": "<p>Contains the configuration information of file formats. IoT Analytics data stores support JSON and <a href=\"https://parquet.apache.org/\">Parquet</a>.</p> <p>The default file format is JSON. You can specify only one format.</p> <p>You can't change the file format after you create the data store.</p>",
			"routing": {
				"send": {
					"property": "fileFormatConfiguration",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Datastore"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Datastore"
					]
				}
			}
		},
		{
			"displayName": "DELETE /pipelines/{pipelineName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Pipeline Name",
			"name": "pipelineName",
			"required": true,
			"description": "The name of the pipeline to delete.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Delete Pipeline"
					]
				}
			}
		},
		{
			"displayName": "GET /pipelines/{pipelineName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Pipeline Name",
			"name": "pipelineName",
			"required": true,
			"description": "The name of the pipeline whose information is retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Pipeline"
					]
				}
			}
		},
		{
			"displayName": "PUT /pipelines/{pipelineName}",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Pipeline Name",
			"name": "pipelineName",
			"required": true,
			"description": "The name of the pipeline to update.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pipeline Activities",
			"name": "pipelineActivities",
			"type": "json",
			"default": "[\n  {\n    \"channel\": {\n      \"name\": {},\n      \"channelName\": {},\n      \"next\": {}\n    },\n    \"lambda\": {},\n    \"datastore\": {},\n    \"addAttributes\": {},\n    \"removeAttributes\": {},\n    \"selectAttributes\": {},\n    \"filter\": {},\n    \"math\": {},\n    \"deviceRegistryEnrich\": {},\n    \"deviceShadowEnrich\": {}\n  }\n]",
			"description": "<p>A list of <code>PipelineActivity</code> objects. Activities perform transformations on your messages, such as removing, renaming or adding message attributes; filtering messages based on attribute values; invoking your Lambda functions on messages for advanced processing; or performing mathematical transformations to normalize device data.</p> <p>The list can be 2-25 <code>PipelineActivity</code> objects and must contain both a <code>channel</code> and a <code>datastore</code> activity. Each entry in the list must contain only one activity. For example:</p> <p> <code>pipelineActivities = [ { \"channel\": { ... } }, { \"lambda\": { ... } }, ... ]</code> </p>",
			"routing": {
				"send": {
					"property": "pipelineActivities",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Update Pipeline"
					]
				}
			}
		},
		{
			"displayName": "GET /logging",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Logging Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Describe Logging Options"
					]
				}
			}
		},
		{
			"displayName": "PUT /logging",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Logging Options"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Logging Options",
			"name": "loggingOptions",
			"type": "json",
			"default": "{\n  \"level\": {},\n  \"enabled\": {}\n}",
			"description": "Information about logging options.",
			"routing": {
				"send": {
					"property": "loggingOptions",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Logging Options"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Put Logging Options"
					]
				}
			}
		},
		{
			"displayName": "GET /datasets/{datasetName}/contents",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dataset Contents"
					]
				}
			}
		},
		{
			"displayName": "Dataset Name",
			"name": "datasetName",
			"required": true,
			"description": "The name of the dataset whose contents information you want to list.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dataset Contents"
					]
				}
			}
		},
		{
			"displayName": "Next Token",
			"name": "nextToken",
			"description": "The token for the next set of results.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "nextToken",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dataset Contents"
					]
				}
			}
		},
		{
			"displayName": "Max Results",
			"name": "maxResults",
			"description": "The maximum number of results to return in this request.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxResults",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dataset Contents"
					]
				}
			}
		},
		{
			"displayName": "Scheduled On Or After",
			"name": "scheduledOnOrAfter",
			"description": "A filter to limit results to those dataset contents whose creation is scheduled on or after the given time. See the field <code>triggers.schedule</code> in the <code>CreateDataset</code> request. (timestamp)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "scheduledOnOrAfter",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dataset Contents"
					]
				}
			}
		},
		{
			"displayName": "Scheduled Before",
			"name": "scheduledBefore",
			"description": "A filter to limit results to those dataset contents whose creation is scheduled before the given time. See the field <code>triggers.schedule</code> in the <code>CreateDataset</code> request. (timestamp)",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "scheduledBefore",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dataset Contents"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Dataset Contents"
					]
				}
			}
		},
		{
			"displayName": "GET /tags#resourceArn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of the resource whose tags you want to list.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"List Tags For Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /tags#resourceArn",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of the resource whose tags you want to modify.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Tags",
			"name": "tags",
			"type": "json",
			"default": "[\n  {\n    \"value\": {}\n  }\n]",
			"description": "The new or modified tags for the resource.",
			"routing": {
				"send": {
					"property": "tags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Tag Resource"
					]
				}
			}
		},
		{
			"displayName": "POST /pipelineactivities/run",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Pipeline Activity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Pipeline Activity",
			"name": "pipelineActivity",
			"type": "json",
			"default": "{\n  \"channel\": {\n    \"name\": {},\n    \"channelName\": {},\n    \"next\": {}\n  },\n  \"lambda\": {},\n  \"datastore\": {},\n  \"addAttributes\": {},\n  \"removeAttributes\": {},\n  \"selectAttributes\": {},\n  \"filter\": {},\n  \"math\": {},\n  \"deviceRegistryEnrich\": {},\n  \"deviceShadowEnrich\": {}\n}",
			"description": "An activity that performs a transformation on a message.",
			"routing": {
				"send": {
					"property": "pipelineActivity",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Pipeline Activity"
					]
				}
			}
		},
		{
			"required": true,
			"displayName": "Payloads",
			"name": "payloads",
			"type": "json",
			"default": "[\n  null\n]",
			"description": "The sample message payloads on which the pipeline activity is run.",
			"routing": {
				"send": {
					"property": "payloads",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Pipeline Activity"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Run Pipeline Activity"
					]
				}
			}
		},
		{
			"displayName": "GET /channels/{channelName}/sample",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sample Channel Data"
					]
				}
			}
		},
		{
			"displayName": "Channel Name",
			"name": "channelName",
			"required": true,
			"description": "The name of the channel whose message samples are retrieved.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sample Channel Data"
					]
				}
			}
		},
		{
			"displayName": "Max Messages",
			"name": "maxMessages",
			"description": "The number of sample messages to be retrieved. The limit is 10. The default is also 10.",
			"default": 0,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "maxMessages",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sample Channel Data"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"description": "The start of the time window from which sample messages are retrieved.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "startTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sample Channel Data"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"description": "The end of the time window from which sample messages are retrieved.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "endTime",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sample Channel Data"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Sample Channel Data"
					]
				}
			}
		},
		{
			"displayName": "POST /pipelines/{pipelineName}/reprocessing",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "Pipeline Name",
			"name": "pipelineName",
			"required": true,
			"description": "The name of the pipeline on which to start reprocessing.",
			"default": "",
			"type": "string",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "Start Time",
			"name": "startTime",
			"type": "string",
			"default": "",
			"description": "<p>The start time (inclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>startTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>",
			"routing": {
				"send": {
					"property": "startTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "End Time",
			"name": "endTime",
			"type": "string",
			"default": "",
			"description": "<p>The end time (exclusive) of raw message data that is reprocessed.</p> <p>If you specify a value for the <code>endTime</code> parameter, you must not use the <code>channelMessages</code> object.</p>",
			"routing": {
				"send": {
					"property": "endTime",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "Channel Messages",
			"name": "channelMessages",
			"type": "json",
			"default": "{\n  \"s3Paths\": [\n    null\n  ]\n}",
			"description": "Specifies one or more sets of channel messages.",
			"routing": {
				"send": {
					"property": "channelMessages",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Start Pipeline Reprocessing"
					]
				}
			}
		},
		{
			"displayName": "DELETE /tags#resourceArn&tagKeys",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Resource Arn",
			"name": "resourceArn",
			"required": true,
			"description": "The ARN of the resource whose tags you want to remove.",
			"default": "",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "resourceArn",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Tag Keys",
			"name": "tagKeys",
			"required": true,
			"description": "The keys of those tags which you want to remove.",
			"default": "[\n  null\n]",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "tagKeys",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
		{
			"displayName": "Hmac API Key",
			"name": "security_hmac",
			"type": "string",
			"default": "",
			"description": "Amazon Signature authorization v4",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"Authorization": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Default"
					],
					"operation": [
						"Untag Resource"
					]
				}
			}
		},
];
