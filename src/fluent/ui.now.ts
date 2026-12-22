import '@servicenow/sdk/global'
import { ApplicationMenu, Form, List, Record, UiMacro, UiPage, default_view } from '@servicenow/sdk/core'
import page from '../client/index.html'
import { operatorRole } from './security.now'

UiPage({
    $id: Now.ID['page-center'],
    endpoint: 'x_bird_ops_center.do',
    description: 'Bird Operations Center',
    category: 'general',
    html: page,
    direct: true,
})

// The still, shown on the classic form of all three record types.
UiMacro({
    $id: Now.ID['macro-photo'],
    name: 'bird_photo',
    description: "Shows the still photo of the current visit, or of the current record's visit. Takes no parameters.",
    xml: Now.include('./bird-photo.jelly.xml'),
})
const visitPhoto = Record({
    $id: Now.ID['formatter-photo-visit'],
    table: 'sys_ui_formatter',
    data: { name: 'Bird photo', type: 'formatter', formatter: 'x_bird_ops_bird_photo.xml', table: 'x_bird_ops_visit', active: true },
})
const reviewPhoto = Record({
    $id: Now.ID['formatter-photo-review'],
    table: 'sys_ui_formatter',
    data: { name: 'Bird photo', type: 'formatter', formatter: 'x_bird_ops_bird_photo.xml', table: 'x_bird_ops_review', active: true },
})
const intrusionPhoto = Record({
    $id: Now.ID['formatter-photo-intrusion'],
    table: 'sys_ui_formatter',
    data: { name: 'Bird photo', type: 'formatter', formatter: 'x_bird_ops_bird_photo.xml', table: 'x_bird_ops_intrusion', active: true },
})

const menu = ApplicationMenu({
    $id: Now.ID['menu'],
    title: 'Bird Operations Center',
    hint: 'Live bird feeder operations',
    roles: [operatorRole],
    active: true,
})

const role = ['x_bird_ops.operator']

Record({
    $id: Now.ID['mod-center'],
    table: 'sys_app_module',
    data: { title: 'Operations Center', application: menu, link_type: 'DIRECT', query: 'x_bird_ops_center.do', roles: role, active: true, order: 100 },
})
Record({
    $id: Now.ID['mod-reviews'],
    table: 'sys_app_module',
    data: { title: 'Birds to identify', application: menu, link_type: 'LIST', name: 'x_bird_ops_review', filter: 'active=true', roles: role, active: true, order: 200 },
})
Record({
    $id: Now.ID['mod-intrusions'],
    table: 'sys_app_module',
    data: { title: 'Security incidents', application: menu, link_type: 'LIST', name: 'x_bird_ops_intrusion', roles: role, active: true, order: 300 },
})
Record({
    $id: Now.ID['mod-visits'],
    table: 'sys_app_module',
    data: { title: 'All visits', application: menu, link_type: 'LIST', name: 'x_bird_ops_visit', roles: role, active: true, order: 400 },
})
Record({
    $id: Now.ID['mod-species'],
    table: 'sys_app_module',
    data: { title: 'Species', application: menu, link_type: 'LIST', name: 'x_bird_ops_species', roles: role, active: true, order: 500 },
})

List({
    table: 'x_bird_ops_visit',
    view: default_view,
    columns: ['number', 'started_at', 'species', 'label_state', 'confidence', 'clip_count', 'origin', 'correction_state'],
})
List({ table: 'x_bird_ops_species', view: default_view, columns: ['name', 'scientific_name', 'is_intruder'] })
List({
    table: 'x_bird_ops_review',
    view: default_view,
    columns: ['number', 'short_description', 'best_guess', 'best_guess_confidence', 'verdict', 'confirmed_species', 'state', 'opened_at'],
})
List({
    table: 'x_bird_ops_intrusion',
    view: default_view,
    columns: ['number', 'priority', 'short_description', 'breach_count', 'state', 'opened_at', 'closed_at'],
})

Form({
    table: 'x_bird_ops_visit',
    view: default_view,
    sections: [
        {
            caption: 'Visit',
            content: [
                { layout: 'one-column', elements: [{ type: 'formatter', formatterRef: visitPhoto }] },
                {
                    layout: 'two-column',
                    leftElements: [
                        { type: 'table_field', field: 'number' },
                        { type: 'table_field', field: 'species' },
                        { type: 'table_field', field: 'label_state' },
                        { type: 'table_field', field: 'confidence' },
                        { type: 'table_field', field: 'best_guess' },
                        { type: 'table_field', field: 'best_guess_confidence' },
                        { type: 'table_field', field: 'sex' },
                    ],
                    rightElements: [
                        { type: 'table_field', field: 'started_at' },
                        { type: 'table_field', field: 'duration_s' },
                        { type: 'table_field', field: 'clip_count' },
                        { type: 'table_field', field: 'origin' },
                        { type: 'table_field', field: 'intrusion' },
                        { type: 'table_field', field: 'correction_state' },
                        { type: 'table_field', field: 'correction_message' },
                    ],
                },
            ],
        },
    ],
})
Form({
    table: 'x_bird_ops_species',
    view: default_view,
    sections: [
        {
            caption: 'Species',
            content: [
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'table_field', field: 'name' },
                        { type: 'table_field', field: 'scientific_name' },
                        { type: 'table_field', field: 'slug' },
                        { type: 'table_field', field: 'is_intruder' },
                    ],
                },
            ],
        },
    ],
})
Form({
    table: 'x_bird_ops_review',
    view: default_view,
    sections: [
        {
            caption: 'Review',
            content: [
                { layout: 'one-column', elements: [{ type: 'formatter', formatterRef: reviewPhoto }] },
                {
                    layout: 'two-column',
                    leftElements: [
                        { type: 'table_field', field: 'number' },
                        { type: 'table_field', field: 'visit' },
                        { type: 'table_field', field: 'best_guess' },
                        { type: 'table_field', field: 'best_guess_confidence' },
                    ],
                    rightElements: [
                        { type: 'table_field', field: 'state' },
                        { type: 'table_field', field: 'assigned_to' },
                        { type: 'table_field', field: 'verdict' },
                        { type: 'table_field', field: 'confirmed_species' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'table_field', field: 'short_description' },
                        { type: 'table_field', field: 'work_notes' },
                        { type: 'formatter', formatterRef: 'Activities_Filtered' },
                    ],
                },
            ],
        },
    ],
})
Form({
    table: 'x_bird_ops_intrusion',
    view: default_view,
    sections: [
        {
            caption: 'Security incident',
            content: [
                { layout: 'one-column', elements: [{ type: 'formatter', formatterRef: intrusionPhoto }] },
                {
                    layout: 'two-column',
                    leftElements: [
                        { type: 'table_field', field: 'number' },
                        { type: 'table_field', field: 'suspect' },
                        { type: 'table_field', field: 'visit' },
                        { type: 'table_field', field: 'breach_count' },
                    ],
                    rightElements: [
                        { type: 'table_field', field: 'priority' },
                        { type: 'table_field', field: 'state' },
                        { type: 'table_field', field: 'assigned_to' },
                        { type: 'table_field', field: 'last_breach_at' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { type: 'table_field', field: 'short_description' },
                        { type: 'table_field', field: 'description' },
                        { type: 'table_field', field: 'work_notes' },
                        { type: 'formatter', formatterRef: 'Activities_Filtered' },
                    ],
                },
            ],
        },
    ],
})
