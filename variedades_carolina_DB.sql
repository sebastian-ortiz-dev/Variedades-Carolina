--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5
-- Dumped by pg_dump version 17.5

-- Started on 2026-12-10 18:47:54

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- TOC entry 6 (class 2615 OID 99570)
-- Name: autenticacion; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA IF NOT EXISTS autenticacion;


--
-- TOC entry 9 (class 2615 OID 99573)
-- Name: currency; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA IF NOT EXISTS currency;


--
-- TOC entry 10 (class 2615 OID 99574)
-- Name: deudores; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA IF NOT EXISTS deudores;


--
-- TOC entry 7 (class 2615 OID 99571)
-- Name: inventario; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA IF NOT EXISTS inventario;


--
-- TOC entry 8 (class 2615 OID 99572)
-- Name: ventas; Type: SCHEMA; Schema: -; Owner: -
--

CREATE SCHEMA IF NOT EXISTS ventas;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- TOC entry 225 (class 1259 OID 99593)
-- Name: refreh_token; Type: TABLE; Schema: autenticacion; Owner: -
--

CREATE TABLE IF NOT EXISTS autenticacion.refreh_token (
    id_refresh integer NOT NULL,
    id_usuario integer NOT NULL,
    uuid character varying(500) NOT NULL,
    fecha date NOT NULL,
    revoked boolean DEFAULT false NOT NULL
);


--
-- TOC entry 224 (class 1259 OID 99592)
-- Name: refreh_token_id_refresh_seq; Type: SEQUENCE; Schema: autenticacion; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS autenticacion.refreh_token_id_refresh_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5294 (class 0 OID 0)
-- Dependencies: 224
-- Name: refreh_token_id_refresh_seq; Type: SEQUENCE OWNED BY; Schema: autenticacion; Owner: -
--

ALTER SEQUENCE autenticacion.refreh_token_id_refresh_seq OWNED BY autenticacion.refreh_token.id_refresh;


--
-- TOC entry 227 (class 1259 OID 99607)
-- Name: roles; Type: TABLE; Schema: autenticacion; Owner: -
--

CREATE TABLE IF NOT EXISTS autenticacion.roles (
    id_rol integer NOT NULL,
    id_rol_visual character varying(250) NOT NULL,
    nombre_rol character varying(50) NOT NULL
);


--
-- TOC entry 226 (class 1259 OID 99606)
-- Name: roles_id_rol_seq; Type: SEQUENCE; Schema: autenticacion; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS autenticacion.roles_id_rol_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5295 (class 0 OID 0)
-- Dependencies: 226
-- Name: roles_id_rol_seq; Type: SEQUENCE OWNED BY; Schema: autenticacion; Owner: -
--

ALTER SEQUENCE autenticacion.roles_id_rol_seq OWNED BY autenticacion.roles.id_rol;


--
-- TOC entry 223 (class 1259 OID 99576)
-- Name: usuarios; Type: TABLE; Schema: autenticacion; Owner: -
--

CREATE TABLE IF NOT EXISTS autenticacion.usuarios (
    id_usuario integer NOT NULL,
    id_usuario_visual character varying(500) NOT NULL,
    nombre character varying(100) NOT NULL,
    imagen character varying(250) NOT NULL,
    password character varying(500) NOT NULL,
    correo character varying(150),
    cedula character varying(250),
    rol integer NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT now(),
    borrado boolean DEFAULT false
);


--
-- TOC entry 222 (class 1259 OID 99575)
-- Name: usuarios_id_usuario_seq; Type: SEQUENCE; Schema: autenticacion; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS autenticacion.usuarios_id_usuario_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5296 (class 0 OID 0)
-- Dependencies: 222
-- Name: usuarios_id_usuario_seq; Type: SEQUENCE OWNED BY; Schema: autenticacion; Owner: -
--

ALTER SEQUENCE autenticacion.usuarios_id_usuario_seq OWNED BY autenticacion.usuarios.id_usuario;


--
-- TOC entry 267 (class 1259 OID 99831)
-- Name: bancos; Type: TABLE; Schema: currency; Owner: -
--

CREATE TABLE IF NOT EXISTS currency.bancos (
    id_banco integer NOT NULL,
    nombre character varying(250) NOT NULL,
    codigo_banco character varying(250),
    borrado boolean DEFAULT true,
    id_visible_banco character varying(250) NOT NULL
);


--
-- TOC entry 266 (class 1259 OID 99830)
-- Name: bancos_id_banco_seq; Type: SEQUENCE; Schema: currency; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS currency.bancos_id_banco_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5297 (class 0 OID 0)
-- Dependencies: 266
-- Name: bancos_id_banco_seq; Type: SEQUENCE OWNED BY; Schema: currency; Owner: -
--

ALTER SEQUENCE currency.bancos_id_banco_seq OWNED BY currency.bancos.id_banco;


--
-- TOC entry 265 (class 1259 OID 99815)
-- Name: historial_tasas; Type: TABLE; Schema: currency; Owner: -
--

CREATE TABLE IF NOT EXISTS currency.historial_tasas (
    id_tasa integer NOT NULL,
    id_tasas_visual character varying(250) NOT NULL,
    fecha_tasa date NOT NULL,
    ultima_actualizacion timestamp with time zone DEFAULT now(),
    moneda character varying(150) NOT NULL,
    promedio numeric(18,8) NOT NULL,
    fuente character varying(150) NOT NULL
);


--
-- TOC entry 5298 (class 0 OID 0)
-- Dependencies: 265
-- Name: COLUMN historial_tasas.fecha_tasa; Type: COMMENT; Schema: currency; Owner: -
--

COMMENT ON COLUMN currency.historial_tasas.fecha_tasa IS 'Una fila por día para evitar duplicados';


--
-- TOC entry 264 (class 1259 OID 99814)
-- Name: historial_tasas_id_tasa_seq; Type: SEQUENCE; Schema: currency; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS currency.historial_tasas_id_tasa_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5299 (class 0 OID 0)
-- Dependencies: 264
-- Name: historial_tasas_id_tasa_seq; Type: SEQUENCE OWNED BY; Schema: currency; Owner: -
--

ALTER SEQUENCE currency.historial_tasas_id_tasa_seq OWNED BY currency.historial_tasas.id_tasa;


--
-- TOC entry 270 (class 1259 OID 99851)
-- Name: pago_movil; Type: TABLE; Schema: currency; Owner: -
--

CREATE TABLE IF NOT EXISTS currency.pago_movil (
    id_pago integer NOT NULL,
    id_pago_visual character varying(200) NOT NULL,
    id_user integer,
    telefono character varying(250) NOT NULL,
    id_banco integer NOT NULL,
    activo boolean DEFAULT true NOT NULL,
    cedula_rif character varying(250) NOT NULL,
    tipo bigint NOT NULL
);


--
-- TOC entry 269 (class 1259 OID 99850)
-- Name: pago_movil_id_movil_seq; Type: SEQUENCE; Schema: currency; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS currency.pago_movil_id_movil_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5300 (class 0 OID 0)
-- Dependencies: 269
-- Name: pago_movil_id_movil_seq; Type: SEQUENCE OWNED BY; Schema: currency; Owner: -
--

ALTER SEQUENCE currency.pago_movil_id_movil_seq OWNED BY currency.pago_movil.id_pago;


--
-- TOC entry 268 (class 1259 OID 99843)
-- Name: tarifas_operadoras; Type: TABLE; Schema: currency; Owner: -
--

CREATE TABLE IF NOT EXISTS currency.tarifas_operadoras (
    id bigint NOT NULL,
    id_visual character varying(200) NOT NULL,
    operadora character varying(200) NOT NULL,
    tarifas jsonb,
    borrado boolean DEFAULT false NOT NULL,
    ultima_actua timestamp with time zone
);


--
-- TOC entry 286 (class 1259 OID 254087)
-- Name: tarifas_operadoras_id_seq; Type: SEQUENCE; Schema: currency; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS currency.tarifas_operadoras_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5306 (class 0 OID 0)
-- Dependencies: 286
-- Name: tarifas_operadoras_id_seq; Type: SEQUENCE OWNED BY; Schema: currency; Owner: -
--

ALTER SEQUENCE currency.tarifas_operadoras_id_seq OWNED BY currency.tarifas_operadoras.id;


--
-- TOC entry 286 (class 1259 OID 221311)
-- Name: tipo_pago; Type: TABLE; Schema: currency; Owner: -
--

CREATE TABLE IF NOT EXISTS currency.tipo_pago (
    id_tipo bigint NOT NULL,
    tipo character varying(100) NOT NULL,
    id_visual_tipo character varying(250) DEFAULT gen_random_uuid() NOT NULL
);


--
-- TOC entry 285 (class 1259 OID 221310)
-- Name: tipo_pago_id_tipo_seq; Type: SEQUENCE; Schema: currency; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS currency.tipo_pago_id_tipo_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5301 (class 0 OID 0)
-- Dependencies: 285
-- Name: tipo_pago_id_tipo_seq; Type: SEQUENCE OWNED BY; Schema: currency; Owner: -
--

ALTER SEQUENCE currency.tipo_pago_id_tipo_seq OWNED BY currency.tipo_pago.id_tipo;


--
-- TOC entry 272 (class 1259 OID 99861)
-- Name: clientes; Type: TABLE; Schema: deudores; Owner: -
--

CREATE TABLE IF NOT EXISTS deudores.clientes (
    id_cliente integer NOT NULL,
    id_cliente_visual character varying(50) NOT NULL,
    nombre character varying(150) NOT NULL,
    telefono character varying(50),
    direccion text,
    fecha_creacion timestamp without time zone DEFAULT now(),
    borrado boolean DEFAULT false
);


--
-- TOC entry 271 (class 1259 OID 99860)
-- Name: clientes_id_cliente_seq; Type: SEQUENCE; Schema: deudores; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS deudores.clientes_id_cliente_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5302 (class 0 OID 0)
-- Dependencies: 271
-- Name: clientes_id_cliente_seq; Type: SEQUENCE OWNED BY; Schema: deudores; Owner: -
--

ALTER SEQUENCE deudores.clientes_id_cliente_seq OWNED BY deudores.clientes.id_cliente;


--
-- TOC entry 276 (class 1259 OID 99881)
-- Name: cuentas_por_cobrar; Type: TABLE; Schema: deudores; Owner: -
--

CREATE TABLE IF NOT EXISTS deudores.cuentas_por_cobrar (
    id_cuenta integer NOT NULL,
    id_cuenta_visible character varying(250) NOT NULL,
    id_cuenta_codigo character varying(250) NOT NULL,
    id_cliente integer NOT NULL,
    monto_original integer NOT NULL,
    saldo_pendiente integer NOT NULL,
    estado_cuenta integer NOT NULL,
    id_venta_final integer,
    fecha_creado timestamp without time zone NOT NULL,
    fecha_ultimo_pago timestamp without time zone,
    ultima_actualizacion timestamp without time zone DEFAULT now()
);


--
-- TOC entry 5303 (class 0 OID 0)
-- Dependencies: 276
-- Name: COLUMN cuentas_por_cobrar.estado_cuenta; Type: COMMENT; Schema: deudores; Owner: -
--

COMMENT ON COLUMN deudores.cuentas_por_cobrar.estado_cuenta IS 'false = Abierta/Debe, true = Cerrada/Pagada';


--
-- TOC entry 5304 (class 0 OID 0)
-- Dependencies: 276
-- Name: COLUMN cuentas_por_cobrar.id_venta_final; Type: COMMENT; Schema: deudores; Owner: -
--

COMMENT ON COLUMN deudores.cuentas_por_cobrar.id_venta_final IS 'ID de la factura generada en ventas al cerrar la cuenta';


--
-- TOC entry 275 (class 1259 OID 99880)
-- Name: cuentas_por_cobrar_id_cuenta_seq; Type: SEQUENCE; Schema: deudores; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS deudores.cuentas_por_cobrar_id_cuenta_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5305 (class 0 OID 0)
-- Dependencies: 275
-- Name: cuentas_por_cobrar_id_cuenta_seq; Type: SEQUENCE OWNED BY; Schema: deudores; Owner: -
--

ALTER SEQUENCE deudores.cuentas_por_cobrar_id_cuenta_seq OWNED BY deudores.cuentas_por_cobrar.id_cuenta;


--
-- TOC entry 274 (class 1259 OID 99874)
-- Name: estado_cuenta; Type: TABLE; Schema: deudores; Owner: -
--

CREATE TABLE IF NOT EXISTS deudores.estado_cuenta (
    id_estado integer NOT NULL,
    estado character varying(50) NOT NULL
);


--
-- TOC entry 273 (class 1259 OID 99873)
-- Name: estado_cuenta_id_estado_seq; Type: SEQUENCE; Schema: deudores; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS deudores.estado_cuenta_id_estado_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5306 (class 0 OID 0)
-- Dependencies: 273
-- Name: estado_cuenta_id_estado_seq; Type: SEQUENCE OWNED BY; Schema: deudores; Owner: -
--

ALTER SEQUENCE deudores.estado_cuenta_id_estado_seq OWNED BY deudores.estado_cuenta.id_estado;


--
-- TOC entry 280 (class 1259 OID 99906)
-- Name: historial_fiado; Type: TABLE; Schema: deudores; Owner: -
--

CREATE TABLE IF NOT EXISTS deudores.historial_fiado (
    id_fiado integer NOT NULL,
    id_visible integer NOT NULL,
    id_cuenta integer NOT NULL,
    id_usuario integer NOT NULL,
    fecha timestamp without time zone NOT NULL
);


--
-- TOC entry 279 (class 1259 OID 99905)
-- Name: historial_fiado_id_fiado_seq; Type: SEQUENCE; Schema: deudores; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS deudores.historial_fiado_id_fiado_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5307 (class 0 OID 0)
-- Dependencies: 279
-- Name: historial_fiado_id_fiado_seq; Type: SEQUENCE OWNED BY; Schema: deudores; Owner: -
--

ALTER SEQUENCE deudores.historial_fiado_id_fiado_seq OWNED BY deudores.historial_fiado.id_fiado;


--
-- TOC entry 282 (class 1259 OID 99913)
-- Name: historial_pagos; Type: TABLE; Schema: deudores; Owner: -
--

CREATE TABLE IF NOT EXISTS deudores.historial_pagos (
    id_pago integer NOT NULL,
    id_cuenta integer NOT NULL,
    tipo_pago character varying(30) NOT NULL,
    monto_pagado_moneda_local integer NOT NULL,
    tasa_cambio_momento integer NOT NULL,
    equivalente_divisa integer NOT NULL,
    id_metodo_pago integer NOT NULL,
    fecha_pago timestamp without time zone DEFAULT now(),
    nota text
);


--
-- TOC entry 5308 (class 0 OID 0)
-- Dependencies: 282
-- Name: COLUMN historial_pagos.tipo_pago; Type: COMMENT; Schema: deudores; Owner: -
--

COMMENT ON COLUMN deudores.historial_pagos.tipo_pago IS 'abono o completo';


--
-- TOC entry 281 (class 1259 OID 99912)
-- Name: historial_pagos_id_pago_seq; Type: SEQUENCE; Schema: deudores; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS deudores.historial_pagos_id_pago_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5309 (class 0 OID 0)
-- Dependencies: 281
-- Name: historial_pagos_id_pago_seq; Type: SEQUENCE OWNED BY; Schema: deudores; Owner: -
--

ALTER SEQUENCE deudores.historial_pagos_id_pago_seq OWNED BY deudores.historial_pagos.id_pago;


--
-- TOC entry 278 (class 1259 OID 99897)
-- Name: productos_fiados; Type: TABLE; Schema: deudores; Owner: -
--

CREATE TABLE IF NOT EXISTS deudores.productos_fiados (
    id_tabla integer NOT NULL,
    id_cuenta integer NOT NULL,
    id_producto integer NOT NULL,
    cantidad integer NOT NULL,
    precio_unitario numeric(10,2) NOT NULL,
    CONSTRAINT limit_product_acount CHECK ((precio_unitario >= (0)::numeric)),
    CONSTRAINT limit_product_amount CHECK ((cantidad >= 0))
);


--
-- TOC entry 277 (class 1259 OID 99896)
-- Name: productos_fiados_id_tabla_seq; Type: SEQUENCE; Schema: deudores; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS deudores.productos_fiados_id_tabla_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5310 (class 0 OID 0)
-- Dependencies: 277
-- Name: productos_fiados_id_tabla_seq; Type: SEQUENCE OWNED BY; Schema: deudores; Owner: -
--

ALTER SEQUENCE deudores.productos_fiados_id_tabla_seq OWNED BY deudores.productos_fiados.id_tabla;


--
-- TOC entry 284 (class 1259 OID 204925)
-- Name: alicuota; Type: TABLE; Schema: inventario; Owner: -
--

CREATE TABLE IF NOT EXISTS inventario.alicuota (
    id bigint NOT NULL,
    id_vista character varying(200) NOT NULL,
    iva bigint NOT NULL
);


--
-- TOC entry 283 (class 1259 OID 204924)
-- Name: alicuota_id_seq; Type: SEQUENCE; Schema: inventario; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS inventario.alicuota_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5311 (class 0 OID 0)
-- Dependencies: 283
-- Name: alicuota_id_seq; Type: SEQUENCE OWNED BY; Schema: inventario; Owner: -
--

ALTER SEQUENCE inventario.alicuota_id_seq OWNED BY inventario.alicuota.id;


--
-- TOC entry 233 (class 1259 OID 99640)
-- Name: billete_minimo; Type: TABLE; Schema: inventario; Owner: -
--

CREATE TABLE IF NOT EXISTS inventario.billete_minimo (
    id_billete integer NOT NULL,
    id_billete_visual character varying(250) NOT NULL,
    billete numeric(10,2) NOT NULL
);


--
-- TOC entry 232 (class 1259 OID 99639)
-- Name: billete_minimo_id_billete_seq; Type: SEQUENCE; Schema: inventario; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS inventario.billete_minimo_id_billete_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5312 (class 0 OID 0)
-- Dependencies: 232
-- Name: billete_minimo_id_billete_seq; Type: SEQUENCE OWNED BY; Schema: inventario; Owner: -
--

ALTER SEQUENCE inventario.billete_minimo_id_billete_seq OWNED BY inventario.billete_minimo.id_billete;


--
-- TOC entry 231 (class 1259 OID 99629)
-- Name: categorias; Type: TABLE; Schema: inventario; Owner: -
--

CREATE TABLE IF NOT EXISTS inventario.categorias (
    id_categoria integer NOT NULL,
    id_categoria_visual character varying(250) NOT NULL,
    nombre character varying(100) NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT now(),
    borrado boolean DEFAULT false
);


--
-- TOC entry 230 (class 1259 OID 99628)
-- Name: categorias_id_categoria_seq; Type: SEQUENCE; Schema: inventario; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS inventario.categorias_id_categoria_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5313 (class 0 OID 0)
-- Dependencies: 230
-- Name: categorias_id_categoria_seq; Type: SEQUENCE OWNED BY; Schema: inventario; Owner: -
--

ALTER SEQUENCE inventario.categorias_id_categoria_seq OWNED BY inventario.categorias.id_categoria;


--
-- TOC entry 239 (class 1259 OID 99678)
-- Name: historial; Type: TABLE; Schema: inventario; Owner: -
--

CREATE TABLE IF NOT EXISTS inventario.historial (
    id_historial integer NOT NULL,
    id_historial_visual character varying(500) NOT NULL,
    id_movimiento integer NOT NULL,
    id_producto integer NOT NULL,
    cantidad integer NOT NULL,
    id_usuario integer,
    descripcion text,
    fecha_hora timestamp with time zone DEFAULT now(),
    CONSTRAINT limit_historial CHECK ((cantidad >= 0))
);


--
-- TOC entry 5314 (class 0 OID 0)
-- Dependencies: 239
-- Name: COLUMN historial.id_usuario; Type: COMMENT; Schema: inventario; Owner: -
--

COMMENT ON COLUMN inventario.historial.id_usuario IS 'Llave foránea lógica al módulo usuarios';


--
-- TOC entry 238 (class 1259 OID 99677)
-- Name: historial_id_historial_seq; Type: SEQUENCE; Schema: inventario; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS inventario.historial_id_historial_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5315 (class 0 OID 0)
-- Dependencies: 238
-- Name: historial_id_historial_seq; Type: SEQUENCE OWNED BY; Schema: inventario; Owner: -
--

ALTER SEQUENCE inventario.historial_id_historial_seq OWNED BY inventario.historial.id_historial;


--
-- TOC entry 229 (class 1259 OID 99618)
-- Name: medidas; Type: TABLE; Schema: inventario; Owner: -
--

CREATE TABLE IF NOT EXISTS inventario.medidas (
    id_medida integer NOT NULL,
    id_medida_visual character varying(250) NOT NULL,
    nombre character varying(100) NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT now(),
    borrado boolean DEFAULT false NOT NULL,
    abreviatura character varying(100) NOT NULL,
    codigo_estandar character varying(100) NOT NULL
);


--
-- TOC entry 228 (class 1259 OID 99617)
-- Name: medidas_id_medida_seq; Type: SEQUENCE; Schema: inventario; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS inventario.medidas_id_medida_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5316 (class 0 OID 0)
-- Dependencies: 228
-- Name: medidas_id_medida_seq; Type: SEQUENCE OWNED BY; Schema: inventario; Owner: -
--

ALTER SEQUENCE inventario.medidas_id_medida_seq OWNED BY inventario.medidas.id_medida;


--
-- TOC entry 237 (class 1259 OID 99669)
-- Name: movimientos; Type: TABLE; Schema: inventario; Owner: -
--

CREATE TABLE IF NOT EXISTS inventario.movimientos (
    id_movimiento integer NOT NULL,
    id_visual character varying(50) NOT NULL,
    nombre character varying(100) NOT NULL
);


--
-- TOC entry 236 (class 1259 OID 99668)
-- Name: movimientos_id_movimiento_seq; Type: SEQUENCE; Schema: inventario; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS inventario.movimientos_id_movimiento_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5317 (class 0 OID 0)
-- Dependencies: 236
-- Name: movimientos_id_movimiento_seq; Type: SEQUENCE OWNED BY; Schema: inventario; Owner: -
--

ALTER SEQUENCE inventario.movimientos_id_movimiento_seq OWNED BY inventario.movimientos.id_movimiento;


--
-- TOC entry 235 (class 1259 OID 99649)
-- Name: productos; Type: TABLE; Schema: inventario; Owner: -
--

CREATE TABLE IF NOT EXISTS inventario.productos (
    id_product integer NOT NULL,
    id_product_visual character varying(250) NOT NULL,
    product_codigo_barra character varying(250) NOT NULL,
    cantidad integer NOT NULL,
    precio_compra numeric(10,4) NOT NULL,
    porcentaje_ganancia numeric(10,4) NOT NULL,
    descripcion character varying(300),
    id_categoria integer NOT NULL,
    id_medida integer NOT NULL,
    ultimo_movimiento boolean DEFAULT true,
    cantidad_minima integer DEFAULT 5,
    fecha_creacion timestamp with time zone DEFAULT now(),
    borrado boolean DEFAULT false,
    nombre character varying(250),
    imagen character varying(500),
    iva bigint DEFAULT 1 NOT NULL,
    CONSTRAINT limit_amount_product CHECK ((cantidad >= 0)),
    CONSTRAINT limit_earn_product CHECK ((porcentaje_ganancia >= (0)::numeric)),
    CONSTRAINT limit_price_product CHECK ((precio_compra >= (0)::numeric))
);


--
-- TOC entry 5318 (class 0 OID 0)
-- Dependencies: 235
-- Name: COLUMN productos.precio_compra; Type: COMMENT; Schema: inventario; Owner: -
--

COMMENT ON COLUMN inventario.productos.precio_compra IS 'Guardado en centavos';


--
-- TOC entry 234 (class 1259 OID 99648)
-- Name: productos_id_product_seq; Type: SEQUENCE; Schema: inventario; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS inventario.productos_id_product_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5319 (class 0 OID 0)
-- Dependencies: 234
-- Name: productos_id_product_seq; Type: SEQUENCE OWNED BY; Schema: inventario; Owner: -
--

ALTER SEQUENCE inventario.productos_id_product_seq OWNED BY inventario.productos.id_product;


--
-- TOC entry 251 (class 1259 OID 99742)
-- Name: Recarga_telefonica; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas."Recarga_telefonica" (
    id_venta_recarga integer NOT NULL,
    id_venta_historial integer NOT NULL,
    cantidad_ganancia numeric(10,2) NOT NULL,
    porcentaje_cobrado numeric(10,2) NOT NULL,
    CONSTRAINT limit_recharge CHECK ((porcentaje_cobrado >= (0)::numeric)),
    CONSTRAINT limit_recharge_earn CHECK ((cantidad_ganancia >= (0)::numeric))
);


--
-- TOC entry 250 (class 1259 OID 99741)
-- Name: Recarga_telefonica_id_venta_recarga_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas."Recarga_telefonica_id_venta_recarga_seq"
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5320 (class 0 OID 0)
-- Dependencies: 250
-- Name: Recarga_telefonica_id_venta_recarga_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas."Recarga_telefonica_id_venta_recarga_seq" OWNED BY ventas."Recarga_telefonica".id_venta_recarga;


--
-- TOC entry 249 (class 1259 OID 99733)
-- Name: avances; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.avances (
    id_venta_avance integer NOT NULL,
    id_venta_historial integer NOT NULL,
    cantidad_ganancia numeric(10,2) NOT NULL,
    porcentaje_cobrado numeric(10,2) NOT NULL,
    CONSTRAINT limit_cash CHECK ((porcentaje_cobrado >= (0)::numeric)),
    CONSTRAINT limit_cash_earn CHECK ((cantidad_ganancia >= (0)::numeric))
);


--
-- TOC entry 248 (class 1259 OID 99732)
-- Name: avances_id_venta_avance_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.avances_id_venta_avance_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5321 (class 0 OID 0)
-- Dependencies: 248
-- Name: avances_id_venta_avance_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.avances_id_venta_avance_seq OWNED BY ventas.avances.id_venta_avance;


--
-- TOC entry 259 (class 1259 OID 99788)
-- Name: devolucion; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.devolucion (
    id_venta_producto integer NOT NULL,
    id_venta_historial integer NOT NULL,
    id_producto integer NOT NULL,
    cantidad integer NOT NULL,
    detalles text,
    motivo integer NOT NULL,
    CONSTRAINT limit_return_amount CHECK ((cantidad >= 0))
);


--
-- TOC entry 258 (class 1259 OID 99787)
-- Name: devolucion_id_venta_producto_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.devolucion_id_venta_producto_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5322 (class 0 OID 0)
-- Dependencies: 258
-- Name: devolucion_id_venta_producto_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.devolucion_id_venta_producto_seq OWNED BY ventas.devolucion.id_venta_producto;


--
-- TOC entry 255 (class 1259 OID 99761)
-- Name: historial_cierre; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.historial_cierre (
    id_cierre integer NOT NULL,
    id_cierre_visual character varying(500) NOT NULL,
    id_cierre_codigo character varying(250) NOT NULL,
    total numeric(10,2) NOT NULL,
    balance_dia jsonb NOT NULL,
    fecha_cierre timestamp without time zone DEFAULT now(),
    CONSTRAINT limit_close_total CHECK ((total >= (0)::numeric))
);


--
-- TOC entry 5323 (class 0 OID 0)
-- Dependencies: 255
-- Name: COLUMN historial_cierre.fecha_cierre; Type: COMMENT; Schema: ventas; Owner: -
--

COMMENT ON COLUMN ventas.historial_cierre.fecha_cierre IS 'Fecha y hora exacta del cierre';


--
-- TOC entry 254 (class 1259 OID 99760)
-- Name: historial_cierre_id_cierre_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.historial_cierre_id_cierre_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5324 (class 0 OID 0)
-- Dependencies: 254
-- Name: historial_cierre_id_cierre_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.historial_cierre_id_cierre_seq OWNED BY ventas.historial_cierre.id_cierre;


--
-- TOC entry 243 (class 1259 OID 99700)
-- Name: historial_ventas; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.historial_ventas (
    id_venta integer NOT NULL,
    id_venta_visual character varying(500) NOT NULL,
    id_venta_codigo character varying(250) NOT NULL,
    dia_fecha timestamp without time zone DEFAULT now(),
    id_metodo integer NOT NULL,
    id_pago_detalles integer NOT NULL,
    total numeric(10,2) NOT NULL,
    CONSTRAINT limit_sells CHECK ((total >= (0)::numeric))
);


--
-- TOC entry 5325 (class 0 OID 0)
-- Dependencies: 243
-- Name: COLUMN historial_ventas.id_venta_visual; Type: COMMENT; Schema: ventas; Owner: -
--

COMMENT ON COLUMN ventas.historial_ventas.id_venta_visual IS 'Ej: FAC-0001';


--
-- TOC entry 5326 (class 0 OID 0)
-- Dependencies: 243
-- Name: COLUMN historial_ventas.dia_fecha; Type: COMMENT; Schema: ventas; Owner: -
--

COMMENT ON COLUMN ventas.historial_ventas.dia_fecha IS 'Fecha y hora exacta de la transacción';


--
-- TOC entry 5327 (class 0 OID 0)
-- Dependencies: 243
-- Name: COLUMN historial_ventas.total; Type: COMMENT; Schema: ventas; Owner: -
--

COMMENT ON COLUMN ventas.historial_ventas.total IS 'Total de la venta en centavos/enteros';


--
-- TOC entry 242 (class 1259 OID 99699)
-- Name: historial_ventas_id_venta_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.historial_ventas_id_venta_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5328 (class 0 OID 0)
-- Dependencies: 242
-- Name: historial_ventas_id_venta_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.historial_ventas_id_venta_seq OWNED BY ventas.historial_ventas.id_venta;


--
-- TOC entry 261 (class 1259 OID 99798)
-- Name: motivos_devolucion; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.motivos_devolucion (
    id_motivo integer NOT NULL,
    motivo character varying(250) NOT NULL
);


--
-- TOC entry 260 (class 1259 OID 99797)
-- Name: motivos_devolucion_id_motivo_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.motivos_devolucion_id_motivo_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5329 (class 0 OID 0)
-- Dependencies: 260
-- Name: motivos_devolucion_id_motivo_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.motivos_devolucion_id_motivo_seq OWNED BY ventas.motivos_devolucion.id_motivo;


--
-- TOC entry 241 (class 1259 OID 99693)
-- Name: movimiento_caja; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.movimiento_caja (
    id_movimiento integer NOT NULL,
    id_movimiento_visual character varying(100) DEFAULT gen_random_uuid() NOT NULL,
    nombre character varying(100) NOT NULL
);


--
-- TOC entry 5330 (class 0 OID 0)
-- Dependencies: 241
-- Name: COLUMN movimiento_caja.nombre; Type: COMMENT; Schema: ventas; Owner: -
--

COMMENT ON COLUMN ventas.movimiento_caja.nombre IS 'Ej: Efectivo, Débito, Pago Móvil, Divisa';


--
-- TOC entry 240 (class 1259 OID 99692)
-- Name: movimiento_caja_id_movimiento_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.movimiento_caja_id_movimiento_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5331 (class 0 OID 0)
-- Dependencies: 240
-- Name: movimiento_caja_id_movimiento_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.movimiento_caja_id_movimiento_seq OWNED BY ventas.movimiento_caja.id_movimiento;


--
-- TOC entry 257 (class 1259 OID 99776)
-- Name: ofertas; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.ofertas (
    id_oferta integer NOT NULL,
    id_oferta_visible character varying(250) NOT NULL,
    id_producto integer NOT NULL,
    cantidad integer NOT NULL,
    precio_oferta numeric(10,2) NOT NULL,
    oferta_activa boolean DEFAULT true NOT NULL,
    CONSTRAINT limit_offer_amount CHECK ((cantidad >= 0)),
    CONSTRAINT limit_offer_price CHECK ((precio_oferta >= (0)::numeric))
);


--
-- TOC entry 256 (class 1259 OID 99775)
-- Name: ofertas_id_oferta_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.ofertas_id_oferta_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5332 (class 0 OID 0)
-- Dependencies: 256
-- Name: ofertas_id_oferta_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.ofertas_id_oferta_seq OWNED BY ventas.ofertas.id_oferta;


--
-- TOC entry 247 (class 1259 OID 99724)
-- Name: ofertas_vendidas; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.ofertas_vendidas (
    id_venta_oferta integer NOT NULL,
    id_venta integer NOT NULL,
    id_oferta integer NOT NULL,
    cantidad integer NOT NULL,
    precio_unitario numeric(10,2) NOT NULL,
    CONSTRAINT limit_offer CHECK ((precio_unitario >= (0)::numeric)),
    CONSTRAINT limit_offer_amount CHECK ((cantidad >= 0))
);


--
-- TOC entry 246 (class 1259 OID 99723)
-- Name: ofertas_vendidas_id_venta_oferta_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.ofertas_vendidas_id_venta_oferta_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5333 (class 0 OID 0)
-- Dependencies: 246
-- Name: ofertas_vendidas_id_venta_oferta_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.ofertas_vendidas_id_venta_oferta_seq OWNED BY ventas.ofertas_vendidas.id_venta_oferta;


--
-- TOC entry 253 (class 1259 OID 99751)
-- Name: pago_detalles; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.pago_detalles (
    id_pago_detal integer NOT NULL,
    id_venta integer NOT NULL,
    detalles jsonb NOT NULL,
    monto numeric(10,2) NOT NULL,
    CONSTRAINT limit_details_amount CHECK ((monto >= (0)::numeric))
);


--
-- TOC entry 252 (class 1259 OID 99750)
-- Name: pago_detalles_id_pago_detal_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.pago_detalles_id_pago_detal_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5334 (class 0 OID 0)
-- Dependencies: 252
-- Name: pago_detalles_id_pago_detal_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.pago_detalles_id_pago_detal_seq OWNED BY ventas.pago_detalles.id_pago_detal;


--
-- TOC entry 263 (class 1259 OID 99805)
-- Name: parametros; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.parametros (
    id_clave integer NOT NULL,
    label text NOT NULL,
    valor numeric(10,2) NOT NULL,
    descripcion text,
    ultima_actualizado timestamp without time zone NOT NULL,
    CONSTRAINT limit_value CHECK ((valor >= (0)::numeric))
);


--
-- TOC entry 262 (class 1259 OID 99804)
-- Name: parametros_id_clave_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.parametros_id_clave_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5335 (class 0 OID 0)
-- Dependencies: 262
-- Name: parametros_id_clave_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.parametros_id_clave_seq OWNED BY ventas.parametros.id_clave;


--
-- TOC entry 245 (class 1259 OID 99715)
-- Name: productos_vendidos; Type: TABLE; Schema: ventas; Owner: -
--

CREATE TABLE IF NOT EXISTS ventas.productos_vendidos (
    id_venta_producto integer NOT NULL,
    id_venta_historial integer NOT NULL,
    id_producto integer NOT NULL,
    cantidad integer NOT NULL,
    precio_unitario numeric(10,2) NOT NULL,
    CONSTRAINT limit_sells_product CHECK ((precio_unitario >= (0)::numeric)),
    CONSTRAINT limit_sells_product_amount CHECK ((cantidad >= 0))
);


--
-- TOC entry 5336 (class 0 OID 0)
-- Dependencies: 245
-- Name: COLUMN productos_vendidos.id_producto; Type: COMMENT; Schema: ventas; Owner: -
--

COMMENT ON COLUMN ventas.productos_vendidos.id_producto IS 'FK lógica al módulo de inventario';


--
-- TOC entry 5337 (class 0 OID 0)
-- Dependencies: 245
-- Name: COLUMN productos_vendidos.precio_unitario; Type: COMMENT; Schema: ventas; Owner: -
--

COMMENT ON COLUMN ventas.productos_vendidos.precio_unitario IS 'Precio de compra congelado en el momento de la venta';


--
-- TOC entry 244 (class 1259 OID 99714)
-- Name: productos_vendidos_id_venta_producto_seq; Type: SEQUENCE; Schema: ventas; Owner: -
--

CREATE SEQUENCE IF NOT EXISTS ventas.productos_vendidos_id_venta_producto_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- TOC entry 5338 (class 0 OID 0)
-- Dependencies: 244
-- Name: productos_vendidos_id_venta_producto_seq; Type: SEQUENCE OWNED BY; Schema: ventas; Owner: -
--

ALTER SEQUENCE ventas.productos_vendidos_id_venta_producto_seq OWNED BY ventas.productos_vendidos.id_venta_producto;


--
-- TOC entry 4909 (class 2604 OID 99596)
-- Name: refreh_token id_refresh; Type: DEFAULT; Schema: autenticacion; Owner: -
--

ALTER TABLE ONLY autenticacion.refreh_token ALTER COLUMN id_refresh SET DEFAULT nextval('autenticacion.refreh_token_id_refresh_seq'::regclass);


--
-- TOC entry 4911 (class 2604 OID 99610)
-- Name: roles id_rol; Type: DEFAULT; Schema: autenticacion; Owner: -
--

ALTER TABLE ONLY autenticacion.roles ALTER COLUMN id_rol SET DEFAULT nextval('autenticacion.roles_id_rol_seq'::regclass);


--
-- TOC entry 4906 (class 2604 OID 99579)
-- Name: usuarios id_usuario; Type: DEFAULT; Schema: autenticacion; Owner: -
--

ALTER TABLE ONLY autenticacion.usuarios ALTER COLUMN id_usuario SET DEFAULT nextval('autenticacion.usuarios_id_usuario_seq'::regclass);


--
-- TOC entry 4945 (class 2604 OID 99834)
-- Name: bancos id_banco; Type: DEFAULT; Schema: currency; Owner: -
--

ALTER TABLE ONLY currency.bancos ALTER COLUMN id_banco SET DEFAULT nextval('currency.bancos_id_banco_seq'::regclass);


--
-- TOC entry 4943 (class 2604 OID 99818)
-- Name: historial_tasas id_tasa; Type: DEFAULT; Schema: currency; Owner: -
--

ALTER TABLE ONLY currency.historial_tasas ALTER COLUMN id_tasa SET DEFAULT nextval('currency.historial_tasas_id_tasa_seq'::regclass);


--
-- TOC entry 4947 (class 2604 OID 99854)
-- Name: pago_movil id_pago; Type: DEFAULT; Schema: currency; Owner: -
--

ALTER TABLE ONLY currency.pago_movil ALTER COLUMN id_pago SET DEFAULT nextval('currency.pago_movil_id_movil_seq'::regclass);


--
-- TOC entry 4960 (class 2604 OID 221314)
-- Name: tipo_pago id_tipo; Type: DEFAULT; Schema: currency; Owner: -
--

ALTER TABLE ONLY currency.tipo_pago ALTER COLUMN id_tipo SET DEFAULT nextval('currency.tipo_pago_id_tipo_seq'::regclass);


--
-- TOC entry 5085 (class 2604 OID 254089)
-- Name: tarifas_operadoras id; Type: DEFAULT; Schema: currency; Owner: -
--

ALTER TABLE ONLY currency.tarifas_operadoras ALTER COLUMN id SET DEFAULT nextval('currency.tarifas_operadoras_id_seq'::regclass);


--
-- TOC entry 4949 (class 2604 OID 99864)
-- Name: clientes id_cliente; Type: DEFAULT; Schema: deudores; Owner: -
--

ALTER TABLE ONLY deudores.clientes ALTER COLUMN id_cliente SET DEFAULT nextval('deudores.clientes_id_cliente_seq'::regclass);


--
-- TOC entry 4953 (class 2604 OID 99884)
-- Name: cuentas_por_cobrar id_cuenta; Type: DEFAULT; Schema: deudores; Owner: -
--

ALTER TABLE ONLY deudores.cuentas_por_cobrar ALTER COLUMN id_cuenta SET DEFAULT nextval('deudores.cuentas_por_cobrar_id_cuenta_seq'::regclass);


--
-- TOC entry 4952 (class 2604 OID 99877)
-- Name: estado_cuenta id_estado; Type: DEFAULT; Schema: deudores; Owner: -
--

ALTER TABLE ONLY deudores.estado_cuenta ALTER COLUMN id_estado SET DEFAULT nextval('deudores.estado_cuenta_id_estado_seq'::regclass);


--
-- TOC entry 4956 (class 2604 OID 99909)
-- Name: historial_fiado id_fiado; Type: DEFAULT; Schema: deudores; Owner: -
--

ALTER TABLE ONLY deudores.historial_fiado ALTER COLUMN id_fiado SET DEFAULT nextval('deudores.historial_fiado_id_fiado_seq'::regclass);


--
-- TOC entry 4957 (class 2604 OID 99916)
-- Name: historial_pagos id_pago; Type: DEFAULT; Schema: deudores; Owner: -
--

ALTER TABLE ONLY deudores.historial_pagos ALTER COLUMN id_pago SET DEFAULT nextval('deudores.historial_pagos_id_pago_seq'::regclass);


--
-- TOC entry 4955 (class 2604 OID 99900)
-- Name: productos_fiados id_tabla; Type: DEFAULT; Schema: deudores; Owner: -
--

ALTER TABLE ONLY deudores.productos_fiados ALTER COLUMN id_tabla SET DEFAULT nextval('deudores.productos_fiados_id_tabla_seq'::regclass);


--
-- TOC entry 4959 (class 2604 OID 204928)
-- Name: alicuota id; Type: DEFAULT; Schema: inventario; Owner: -
--

ALTER TABLE ONLY inventario.alicuota ALTER COLUMN id SET DEFAULT nextval('inventario.alicuota_id_seq'::regclass);


--
-- TOC entry 4918 (class 2604 OID 99643)
-- Name: billete_minimo id_billete; Type: DEFAULT; Schema: inventario; Owner: -
--

ALTER TABLE ONLY inventario.billete_minimo ALTER COLUMN id_billete SET DEFAULT nextval('inventario.billete_minimo_id_billete_seq'::regclass);


--
-- TOC entry 4915 (class 2604 OID 99632)
-- Name: categorias id_categoria; Type: DEFAULT; Schema: inventario; Owner: -
--

ALTER TABLE ONLY inventario.categorias ALTER COLUMN id_categoria SET DEFAULT nextval('inventario.categorias_id_categoria_seq'::regclass);


--
-- TOC entry 4926 (class 2604 OID 99681)
-- Name: historial id_historial; Type: DEFAULT; Schema: inventario; Owner: -
--

ALTER TABLE ONLY inventario.historial ALTER COLUMN id_historial SET DEFAULT nextval('inventario.historial_id_historial_seq'::regclass);


--
-- TOC entry 4912 (class 2604 OID 99621)
-- Name: medidas id_medida; Type: DEFAULT; Schema: inventario; Owner: -
--

ALTER TABLE ONLY inventario.medidas ALTER COLUMN id_medida SET DEFAULT nextval('inventario.medidas_id_medida_seq'::regclass);


--
-- TOC entry 4925 (class 2604 OID 99672)
-- Name: movimientos id_movimiento; Type: DEFAULT; Schema: inventario; Owner: -
--

ALTER TABLE ONLY inventario.movimientos ALTER COLUMN id_movimiento SET DEFAULT nextval('inventario.movimientos_id_movimiento_seq'::regclass);


--
-- TOC entry 4919 (class 2604 OID 99652)
-- Name: productos id_product; Type: DEFAULT; Schema: inventario; Owner: -
--

ALTER TABLE ONLY inventario.productos ALTER COLUMN id_product SET DEFAULT nextval('inventario.productos_id_product_seq'::regclass);


--
-- TOC entry 4934 (class 2604 OID 99745)
-- Name: Recarga_telefonica id_venta_recarga; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas."Recarga_telefonica" ALTER COLUMN id_venta_recarga SET DEFAULT nextval('ventas."Recarga_telefonica_id_venta_recarga_seq"'::regclass);


--
-- TOC entry 4933 (class 2604 OID 99736)
-- Name: avances id_venta_avance; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.avances ALTER COLUMN id_venta_avance SET DEFAULT nextval('ventas.avances_id_venta_avance_seq'::regclass);


--
-- TOC entry 4940 (class 2604 OID 99791)
-- Name: devolucion id_venta_producto; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.devolucion ALTER COLUMN id_venta_producto SET DEFAULT nextval('ventas.devolucion_id_venta_producto_seq'::regclass);


--
-- TOC entry 4936 (class 2604 OID 99764)
-- Name: historial_cierre id_cierre; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.historial_cierre ALTER COLUMN id_cierre SET DEFAULT nextval('ventas.historial_cierre_id_cierre_seq'::regclass);


--
-- TOC entry 4929 (class 2604 OID 99703)
-- Name: historial_ventas id_venta; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.historial_ventas ALTER COLUMN id_venta SET DEFAULT nextval('ventas.historial_ventas_id_venta_seq'::regclass);


--
-- TOC entry 4941 (class 2604 OID 99801)
-- Name: motivos_devolucion id_motivo; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.motivos_devolucion ALTER COLUMN id_motivo SET DEFAULT nextval('ventas.motivos_devolucion_id_motivo_seq'::regclass);


--
-- TOC entry 4928 (class 2604 OID 99696)
-- Name: movimiento_caja id_movimiento; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.movimiento_caja ALTER COLUMN id_movimiento SET DEFAULT nextval('ventas.movimiento_caja_id_movimiento_seq'::regclass);


--
-- TOC entry 4938 (class 2604 OID 99779)
-- Name: ofertas id_oferta; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.ofertas ALTER COLUMN id_oferta SET DEFAULT nextval('ventas.ofertas_id_oferta_seq'::regclass);


--
-- TOC entry 4932 (class 2604 OID 99727)
-- Name: ofertas_vendidas id_venta_oferta; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.ofertas_vendidas ALTER COLUMN id_venta_oferta SET DEFAULT nextval('ventas.ofertas_vendidas_id_venta_oferta_seq'::regclass);


--
-- TOC entry 4935 (class 2604 OID 99754)
-- Name: pago_detalles id_pago_detal; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.pago_detalles ALTER COLUMN id_pago_detal SET DEFAULT nextval('ventas.pago_detalles_id_pago_detal_seq'::regclass);


--
-- TOC entry 4942 (class 2604 OID 99808)
-- Name: parametros id_clave; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.parametros ALTER COLUMN id_clave SET DEFAULT nextval('ventas.parametros_id_clave_seq'::regclass);


--
-- TOC entry 4931 (class 2604 OID 99718)
-- Name: productos_vendidos id_venta_producto; Type: DEFAULT; Schema: ventas; Owner: -
--

ALTER TABLE ONLY ventas.productos_vendidos ALTER COLUMN id_venta_producto SET DEFAULT nextval('ventas.productos_vendidos_id_venta_producto_seq'::regclass);


--
-- TOC entry 4991 (class 2606 OID 99603)
-- Name: refreh_token refreh_token_id_usuario_key; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.refreh_token'::regclass
          AND conname = 'refreh_token_id_usuario_key'
    ) THEN
        ALTER TABLE ONLY autenticacion.refreh_token
            ADD CONSTRAINT refreh_token_id_usuario_key UNIQUE (id_usuario);
    END IF;
END $$;


--
-- TOC entry 4993 (class 2606 OID 99601)
-- Name: refreh_token refreh_token_pkey; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.refreh_token'::regclass
          AND conname = 'refreh_token_pkey'
    ) THEN
        ALTER TABLE ONLY autenticacion.refreh_token
            ADD CONSTRAINT refreh_token_pkey PRIMARY KEY (id_refresh);
    END IF;
END $$;


--
-- TOC entry 4995 (class 2606 OID 99605)
-- Name: refreh_token refreh_token_uuid_key; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.refreh_token'::regclass
          AND conname = 'refreh_token_uuid_key'
    ) THEN
        ALTER TABLE ONLY autenticacion.refreh_token
            ADD CONSTRAINT refreh_token_uuid_key UNIQUE (uuid);
    END IF;
END $$;


--
-- TOC entry 4997 (class 2606 OID 99614)
-- Name: roles roles_id_rol_visual_key; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.roles'::regclass
          AND conname = 'roles_id_rol_visual_key'
    ) THEN
        ALTER TABLE ONLY autenticacion.roles
            ADD CONSTRAINT roles_id_rol_visual_key UNIQUE (id_rol_visual);
    END IF;
END $$;


--
-- TOC entry 4999 (class 2606 OID 99616)
-- Name: roles roles_nombre_rol_key; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.roles'::regclass
          AND conname = 'roles_nombre_rol_key'
    ) THEN
        ALTER TABLE ONLY autenticacion.roles
            ADD CONSTRAINT roles_nombre_rol_key UNIQUE (nombre_rol);
    END IF;
END $$;


--
-- TOC entry 5001 (class 2606 OID 99612)
-- Name: roles roles_pkey; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.roles'::regclass
          AND conname = 'roles_pkey'
    ) THEN
        ALTER TABLE ONLY autenticacion.roles
            ADD CONSTRAINT roles_pkey PRIMARY KEY (id_rol);
    END IF;
END $$;


--
-- TOC entry 4983 (class 2606 OID 106621)
-- Name: usuarios usuarios_cedula_key; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.usuarios'::regclass
          AND conname = 'usuarios_cedula_key'
    ) THEN
        ALTER TABLE ONLY autenticacion.usuarios
            ADD CONSTRAINT usuarios_cedula_key UNIQUE (cedula);
    END IF;
END $$;


--
-- TOC entry 4985 (class 2606 OID 99589)
-- Name: usuarios usuarios_correo_key; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.usuarios'::regclass
          AND conname = 'usuarios_correo_key'
    ) THEN
        ALTER TABLE ONLY autenticacion.usuarios
            ADD CONSTRAINT usuarios_correo_key UNIQUE (correo);
    END IF;
END $$;


--
-- TOC entry 4987 (class 2606 OID 99587)
-- Name: usuarios usuarios_id_usuario_visual_key; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.usuarios'::regclass
          AND conname = 'usuarios_id_usuario_visual_key'
    ) THEN
        ALTER TABLE ONLY autenticacion.usuarios
            ADD CONSTRAINT usuarios_id_usuario_visual_key UNIQUE (id_usuario_visual);
    END IF;
END $$;


--
-- TOC entry 4989 (class 2606 OID 99585)
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.usuarios'::regclass
          AND conname = 'usuarios_pkey'
    ) THEN
        ALTER TABLE ONLY autenticacion.usuarios
            ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id_usuario);
    END IF;
END $$;


--
-- TOC entry 5076 (class 2606 OID 99842)
-- Name: bancos bancos_codigo_banco_key; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.bancos'::regclass
          AND conname = 'bancos_codigo_banco_key'
    ) THEN
        ALTER TABLE ONLY currency.bancos
            ADD CONSTRAINT bancos_codigo_banco_key UNIQUE (codigo_banco);
    END IF;
END $$;


--
-- TOC entry 5078 (class 2606 OID 99840)
-- Name: bancos bancos_nombre_key; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.bancos'::regclass
          AND conname = 'bancos_nombre_key'
    ) THEN
        ALTER TABLE ONLY currency.bancos
            ADD CONSTRAINT bancos_nombre_key UNIQUE (nombre);
    END IF;
END $$;


--
-- TOC entry 5080 (class 2606 OID 99838)
-- Name: bancos bancos_pkey; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.bancos'::regclass
          AND conname = 'bancos_pkey'
    ) THEN
        ALTER TABLE ONLY currency.bancos
            ADD CONSTRAINT bancos_pkey PRIMARY KEY (id_banco);
    END IF;
END $$;


--
-- TOC entry 5070 (class 2606 OID 99829)
-- Name: historial_tasas historial_tasas_fecha_tasa_key; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.historial_tasas'::regclass
          AND conname = 'historial_tasas_fecha_tasa_key'
    ) THEN
        ALTER TABLE ONLY currency.historial_tasas
            ADD CONSTRAINT historial_tasas_fecha_tasa_key UNIQUE (fecha_tasa);
    END IF;
END $$;


--
-- TOC entry 5072 (class 2606 OID 99825)
-- Name: historial_tasas historial_tasas_id_tasas_visual_key; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.historial_tasas'::regclass
          AND conname = 'historial_tasas_id_tasas_visual_key'
    ) THEN
        ALTER TABLE ONLY currency.historial_tasas
            ADD CONSTRAINT historial_tasas_id_tasas_visual_key UNIQUE (id_tasas_visual);
    END IF;
END $$;


--
-- TOC entry 5074 (class 2606 OID 99823)
-- Name: historial_tasas historial_tasas_pkey; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.historial_tasas'::regclass
          AND conname = 'historial_tasas_pkey'
    ) THEN
        ALTER TABLE ONLY currency.historial_tasas
            ADD CONSTRAINT historial_tasas_pkey PRIMARY KEY (id_tasa);
    END IF;
END $$;


--
-- TOC entry 5086 (class 2606 OID 99859)
-- Name: pago_movil pago_movil_id_movil_visual_key; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.pago_movil'::regclass
          AND conname = 'pago_movil_id_movil_visual_key'
    ) THEN
        ALTER TABLE ONLY currency.pago_movil
            ADD CONSTRAINT pago_movil_id_movil_visual_key UNIQUE (id_pago_visual);
    END IF;
END $$;


--
-- TOC entry 5088 (class 2606 OID 99857)
-- Name: pago_movil pago_movil_pkey; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.pago_movil'::regclass
          AND conname = 'pago_movil_pkey'
    ) THEN
        ALTER TABLE ONLY currency.pago_movil
            ADD CONSTRAINT pago_movil_pkey PRIMARY KEY (id_pago);
    END IF;
END $$;


--
-- TOC entry 5084 (class 2606 OID 99849)
-- Name: tarifas_operadoras tarifas_operadoras_pkey; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.tarifas_operadoras'::regclass
          AND conname = 'tarifas_operadoras_pkey'
    ) THEN
        ALTER TABLE ONLY currency.tarifas_operadoras
            ADD CONSTRAINT tarifas_operadoras_pkey PRIMARY KEY (id);
    END IF;
END $$;


--
-- TOC entry 5113 (class 2606 OID 221316)
-- Name: tipo_pago tipo_pago_pkey; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.tipo_pago'::regclass
          AND conname = 'tipo_pago_pkey'
    ) THEN
        ALTER TABLE ONLY currency.tipo_pago
            ADD CONSTRAINT tipo_pago_pkey PRIMARY KEY (id_tipo);
    END IF;
END $$;


--
-- TOC entry 5082 (class 2606 OID 106633)
-- Name: bancos unique_id_view; Type: CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.bancos'::regclass
          AND conname = 'unique_id_view'
    ) THEN
        ALTER TABLE ONLY currency.bancos
            ADD CONSTRAINT unique_id_view UNIQUE (id_visible_banco);
    END IF;
END $$;


--
-- TOC entry 5091 (class 2606 OID 99872)
-- Name: clientes clientes_id_cliente_visual_key; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.clientes'::regclass
          AND conname = 'clientes_id_cliente_visual_key'
    ) THEN
        ALTER TABLE ONLY deudores.clientes
            ADD CONSTRAINT clientes_id_cliente_visual_key UNIQUE (id_cliente_visual);
    END IF;
END $$;


--
-- TOC entry 5093 (class 2606 OID 99870)
-- Name: clientes clientes_pkey; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.clientes'::regclass
          AND conname = 'clientes_pkey'
    ) THEN
        ALTER TABLE ONLY deudores.clientes
            ADD CONSTRAINT clientes_pkey PRIMARY KEY (id_cliente);
    END IF;
END $$;


--
-- TOC entry 5097 (class 2606 OID 99893)
-- Name: cuentas_por_cobrar cuentas_por_cobrar_id_cuenta_codigo_key; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.cuentas_por_cobrar'::regclass
          AND conname = 'cuentas_por_cobrar_id_cuenta_codigo_key'
    ) THEN
        ALTER TABLE ONLY deudores.cuentas_por_cobrar
            ADD CONSTRAINT cuentas_por_cobrar_id_cuenta_codigo_key UNIQUE (id_cuenta_codigo);
    END IF;
END $$;


--
-- TOC entry 5099 (class 2606 OID 99891)
-- Name: cuentas_por_cobrar cuentas_por_cobrar_id_cuenta_visible_key; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.cuentas_por_cobrar'::regclass
          AND conname = 'cuentas_por_cobrar_id_cuenta_visible_key'
    ) THEN
        ALTER TABLE ONLY deudores.cuentas_por_cobrar
            ADD CONSTRAINT cuentas_por_cobrar_id_cuenta_visible_key UNIQUE (id_cuenta_visible);
    END IF;
END $$;


--
-- TOC entry 5101 (class 2606 OID 99895)
-- Name: cuentas_por_cobrar cuentas_por_cobrar_id_venta_final_key; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.cuentas_por_cobrar'::regclass
          AND conname = 'cuentas_por_cobrar_id_venta_final_key'
    ) THEN
        ALTER TABLE ONLY deudores.cuentas_por_cobrar
            ADD CONSTRAINT cuentas_por_cobrar_id_venta_final_key UNIQUE (id_venta_final);
    END IF;
END $$;


--
-- TOC entry 5103 (class 2606 OID 99889)
-- Name: cuentas_por_cobrar cuentas_por_cobrar_pkey; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.cuentas_por_cobrar'::regclass
          AND conname = 'cuentas_por_cobrar_pkey'
    ) THEN
        ALTER TABLE ONLY deudores.cuentas_por_cobrar
            ADD CONSTRAINT cuentas_por_cobrar_pkey PRIMARY KEY (id_cuenta);
    END IF;
END $$;


--
-- TOC entry 5095 (class 2606 OID 99879)
-- Name: estado_cuenta estado_cuenta_pkey; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.estado_cuenta'::regclass
          AND conname = 'estado_cuenta_pkey'
    ) THEN
        ALTER TABLE ONLY deudores.estado_cuenta
            ADD CONSTRAINT estado_cuenta_pkey PRIMARY KEY (id_estado);
    END IF;
END $$;


--
-- TOC entry 5107 (class 2606 OID 99911)
-- Name: historial_fiado historial_fiado_pkey; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.historial_fiado'::regclass
          AND conname = 'historial_fiado_pkey'
    ) THEN
        ALTER TABLE ONLY deudores.historial_fiado
            ADD CONSTRAINT historial_fiado_pkey PRIMARY KEY (id_fiado);
    END IF;
END $$;


--
-- TOC entry 5109 (class 2606 OID 99921)
-- Name: historial_pagos historial_pagos_pkey; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.historial_pagos'::regclass
          AND conname = 'historial_pagos_pkey'
    ) THEN
        ALTER TABLE ONLY deudores.historial_pagos
            ADD CONSTRAINT historial_pagos_pkey PRIMARY KEY (id_pago);
    END IF;
END $$;


--
-- TOC entry 5105 (class 2606 OID 99904)
-- Name: productos_fiados productos_fiados_pkey; Type: CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.productos_fiados'::regclass
          AND conname = 'productos_fiados_pkey'
    ) THEN
        ALTER TABLE ONLY deudores.productos_fiados
            ADD CONSTRAINT productos_fiados_pkey PRIMARY KEY (id_tabla);
    END IF;
END $$;


--
-- TOC entry 5111 (class 2606 OID 204930)
-- Name: alicuota alicuota_pkey; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.alicuota'::regclass
          AND conname = 'alicuota_pkey'
    ) THEN
        ALTER TABLE ONLY inventario.alicuota
            ADD CONSTRAINT alicuota_pkey PRIMARY KEY (id);
    END IF;
END $$;


--
-- TOC entry 5015 (class 2606 OID 106635)
-- Name: billete_minimo billete_minimo_id_billete_visual_key; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.billete_minimo'::regclass
          AND conname = 'billete_minimo_id_billete_visual_key'
    ) THEN
        ALTER TABLE ONLY inventario.billete_minimo
            ADD CONSTRAINT billete_minimo_id_billete_visual_key UNIQUE (id_billete_visual);
    END IF;
END $$;


--
-- TOC entry 5017 (class 2606 OID 99645)
-- Name: billete_minimo billete_minimo_pkey; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.billete_minimo'::regclass
          AND conname = 'billete_minimo_pkey'
    ) THEN
        ALTER TABLE ONLY inventario.billete_minimo
            ADD CONSTRAINT billete_minimo_pkey PRIMARY KEY (id_billete);
    END IF;
END $$;


--
-- TOC entry 5009 (class 2606 OID 99638)
-- Name: categorias categorias_id_categoria_visual_key; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.categorias'::regclass
          AND conname = 'categorias_id_categoria_visual_key'
    ) THEN
        ALTER TABLE ONLY inventario.categorias
            ADD CONSTRAINT categorias_id_categoria_visual_key UNIQUE (id_categoria_visual);
    END IF;
END $$;


--
-- TOC entry 5011 (class 2606 OID 99636)
-- Name: categorias categorias_pkey; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.categorias'::regclass
          AND conname = 'categorias_pkey'
    ) THEN
        ALTER TABLE ONLY inventario.categorias
            ADD CONSTRAINT categorias_pkey PRIMARY KEY (id_categoria);
    END IF;
END $$;


--
-- TOC entry 5031 (class 2606 OID 99689)
-- Name: historial historial_id_historial_visual_key; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.historial'::regclass
          AND conname = 'historial_id_historial_visual_key'
    ) THEN
        ALTER TABLE ONLY inventario.historial
            ADD CONSTRAINT historial_id_historial_visual_key UNIQUE (id_historial_visual);
    END IF;
END $$;


--
-- TOC entry 5033 (class 2606 OID 99687)
-- Name: historial historial_pkey; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.historial'::regclass
          AND conname = 'historial_pkey'
    ) THEN
        ALTER TABLE ONLY inventario.historial
            ADD CONSTRAINT historial_pkey PRIMARY KEY (id_historial);
    END IF;
END $$;


--
-- TOC entry 5003 (class 2606 OID 99627)
-- Name: medidas medidas_id_medida_visual_key; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.medidas'::regclass
          AND conname = 'medidas_id_medida_visual_key'
    ) THEN
        ALTER TABLE ONLY inventario.medidas
            ADD CONSTRAINT medidas_id_medida_visual_key UNIQUE (id_medida_visual);
    END IF;
END $$;


--
-- TOC entry 5005 (class 2606 OID 99625)
-- Name: medidas medidas_pkey; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.medidas'::regclass
          AND conname = 'medidas_pkey'
    ) THEN
        ALTER TABLE ONLY inventario.medidas
            ADD CONSTRAINT medidas_pkey PRIMARY KEY (id_medida);
    END IF;
END $$;


--
-- TOC entry 5025 (class 2606 OID 99676)
-- Name: movimientos movimientos_id_visual_key; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.movimientos'::regclass
          AND conname = 'movimientos_id_visual_key'
    ) THEN
        ALTER TABLE ONLY inventario.movimientos
            ADD CONSTRAINT movimientos_id_visual_key UNIQUE (id_visual);
    END IF;
END $$;


--
-- TOC entry 5027 (class 2606 OID 99674)
-- Name: movimientos movimientos_pkey; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.movimientos'::regclass
          AND conname = 'movimientos_pkey'
    ) THEN
        ALTER TABLE ONLY inventario.movimientos
            ADD CONSTRAINT movimientos_pkey PRIMARY KEY (id_movimiento);
    END IF;
END $$;


--
-- TOC entry 5019 (class 2606 OID 99665)
-- Name: productos productos_id_product_visual_key; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.productos'::regclass
          AND conname = 'productos_id_product_visual_key'
    ) THEN
        ALTER TABLE ONLY inventario.productos
            ADD CONSTRAINT productos_id_product_visual_key UNIQUE (id_product_visual);
    END IF;
END $$;


--
-- TOC entry 5021 (class 2606 OID 99663)
-- Name: productos productos_pkey; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.productos'::regclass
          AND conname = 'productos_pkey'
    ) THEN
        ALTER TABLE ONLY inventario.productos
            ADD CONSTRAINT productos_pkey PRIMARY KEY (id_product);
    END IF;
END $$;


--
-- TOC entry 5023 (class 2606 OID 99667)
-- Name: productos productos_product_codigo_barra_key; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.productos'::regclass
          AND conname = 'productos_product_codigo_barra_key'
    ) THEN
        ALTER TABLE ONLY inventario.productos
            ADD CONSTRAINT productos_product_codigo_barra_key UNIQUE (product_codigo_barra);
    END IF;
END $$;


--
-- TOC entry 5013 (class 2606 OID 106642)
-- Name: categorias unique_name_category; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.categorias'::regclass
          AND conname = 'unique_name_category'
    ) THEN
        ALTER TABLE ONLY inventario.categorias
            ADD CONSTRAINT unique_name_category UNIQUE (nombre);
    END IF;
END $$;


--
-- TOC entry 5007 (class 2606 OID 106644)
-- Name: medidas unique_name_medi; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.medidas'::regclass
          AND conname = 'unique_name_medi'
    ) THEN
        ALTER TABLE ONLY inventario.medidas
            ADD CONSTRAINT unique_name_medi UNIQUE (nombre);
    END IF;
END $$;


--
-- TOC entry 5029 (class 2606 OID 106646)
-- Name: movimientos unique_name_moviments; Type: CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.movimientos'::regclass
          AND conname = 'unique_name_moviments'
    ) THEN
        ALTER TABLE ONLY inventario.movimientos
            ADD CONSTRAINT unique_name_moviments UNIQUE (nombre);
    END IF;
END $$;


--
-- TOC entry 5050 (class 2606 OID 99749)
-- Name: Recarga_telefonica Recarga_telefonica_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas."Recarga_telefonica"'::regclass
          AND conname = 'Recarga_telefonica_pkey'
    ) THEN
        ALTER TABLE ONLY ventas."Recarga_telefonica"
            ADD CONSTRAINT "Recarga_telefonica_pkey" PRIMARY KEY (id_venta_recarga);
    END IF;
END $$;


--
-- TOC entry 5048 (class 2606 OID 99740)
-- Name: avances avances_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.avances'::regclass
          AND conname = 'avances_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.avances
            ADD CONSTRAINT avances_pkey PRIMARY KEY (id_venta_avance);
    END IF;
END $$;


--
-- TOC entry 5064 (class 2606 OID 99796)
-- Name: devolucion devolucion_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.devolucion'::regclass
          AND conname = 'devolucion_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.devolucion
            ADD CONSTRAINT devolucion_pkey PRIMARY KEY (id_venta_producto);
    END IF;
END $$;


--
-- TOC entry 5054 (class 2606 OID 99774)
-- Name: historial_cierre historial_cierre_id_cierre_codigo_key; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.historial_cierre'::regclass
          AND conname = 'historial_cierre_id_cierre_codigo_key'
    ) THEN
        ALTER TABLE ONLY ventas.historial_cierre
            ADD CONSTRAINT historial_cierre_id_cierre_codigo_key UNIQUE (id_cierre_codigo);
    END IF;
END $$;


--
-- TOC entry 5056 (class 2606 OID 99772)
-- Name: historial_cierre historial_cierre_id_cierre_visual_key; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.historial_cierre'::regclass
          AND conname = 'historial_cierre_id_cierre_visual_key'
    ) THEN
        ALTER TABLE ONLY ventas.historial_cierre
            ADD CONSTRAINT historial_cierre_id_cierre_visual_key UNIQUE (id_cierre_visual);
    END IF;
END $$;


--
-- TOC entry 5058 (class 2606 OID 99770)
-- Name: historial_cierre historial_cierre_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.historial_cierre'::regclass
          AND conname = 'historial_cierre_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.historial_cierre
            ADD CONSTRAINT historial_cierre_pkey PRIMARY KEY (id_cierre);
    END IF;
END $$;


--
-- TOC entry 5038 (class 2606 OID 99713)
-- Name: historial_ventas historial_ventas_id_venta_codigo_key; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.historial_ventas'::regclass
          AND conname = 'historial_ventas_id_venta_codigo_key'
    ) THEN
        ALTER TABLE ONLY ventas.historial_ventas
            ADD CONSTRAINT historial_ventas_id_venta_codigo_key UNIQUE (id_venta_codigo);
    END IF;
END $$;


--
-- TOC entry 5040 (class 2606 OID 99711)
-- Name: historial_ventas historial_ventas_id_venta_visual_key; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.historial_ventas'::regclass
          AND conname = 'historial_ventas_id_venta_visual_key'
    ) THEN
        ALTER TABLE ONLY ventas.historial_ventas
            ADD CONSTRAINT historial_ventas_id_venta_visual_key UNIQUE (id_venta_visual);
    END IF;
END $$;


--
-- TOC entry 5042 (class 2606 OID 99709)
-- Name: historial_ventas historial_ventas_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.historial_ventas'::regclass
          AND conname = 'historial_ventas_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.historial_ventas
            ADD CONSTRAINT historial_ventas_pkey PRIMARY KEY (id_venta);
    END IF;
END $$;


--
-- TOC entry 5066 (class 2606 OID 99803)
-- Name: motivos_devolucion motivos_devolucion_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.motivos_devolucion'::regclass
          AND conname = 'motivos_devolucion_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.motivos_devolucion
            ADD CONSTRAINT motivos_devolucion_pkey PRIMARY KEY (id_motivo);
    END IF;
END $$;


--
-- TOC entry 5036 (class 2606 OID 99698)
-- Name: movimiento_caja movimiento_caja_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.movimiento_caja'::regclass
          AND conname = 'movimiento_caja_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.movimiento_caja
            ADD CONSTRAINT movimiento_caja_pkey PRIMARY KEY (id_movimiento);
    END IF;
END $$;


--
-- TOC entry 5060 (class 2606 OID 99786)
-- Name: ofertas ofertas_id_oferta_visible_key; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.ofertas'::regclass
          AND conname = 'ofertas_id_oferta_visible_key'
    ) THEN
        ALTER TABLE ONLY ventas.ofertas
            ADD CONSTRAINT ofertas_id_oferta_visible_key UNIQUE (id_oferta_visible);
    END IF;
END $$;


--
-- TOC entry 5062 (class 2606 OID 99784)
-- Name: ofertas ofertas_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.ofertas'::regclass
          AND conname = 'ofertas_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.ofertas
            ADD CONSTRAINT ofertas_pkey PRIMARY KEY (id_oferta);
    END IF;
END $$;


--
-- TOC entry 5046 (class 2606 OID 99731)
-- Name: ofertas_vendidas ofertas_vendidas_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.ofertas_vendidas'::regclass
          AND conname = 'ofertas_vendidas_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.ofertas_vendidas
            ADD CONSTRAINT ofertas_vendidas_pkey PRIMARY KEY (id_venta_oferta);
    END IF;
END $$;


--
-- TOC entry 5052 (class 2606 OID 99759)
-- Name: pago_detalles pago_detalles_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.pago_detalles'::regclass
          AND conname = 'pago_detalles_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.pago_detalles
            ADD CONSTRAINT pago_detalles_pkey PRIMARY KEY (id_pago_detal);
    END IF;
END $$;


--
-- TOC entry 5068 (class 2606 OID 99813)
-- Name: parametros parametros_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.parametros'::regclass
          AND conname = 'parametros_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.parametros
            ADD CONSTRAINT parametros_pkey PRIMARY KEY (id_clave);
    END IF;
END $$;


--
-- TOC entry 5044 (class 2606 OID 99722)
-- Name: productos_vendidos productos_vendidos_pkey; Type: CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.productos_vendidos'::regclass
          AND conname = 'productos_vendidos_pkey'
    ) THEN
        ALTER TABLE ONLY ventas.productos_vendidos
            ADD CONSTRAINT productos_vendidos_pkey PRIMARY KEY (id_venta_producto);
    END IF;
END $$;


--
-- TOC entry 5089 (class 1259 OID 221322)
-- Name: pago_movil_unico_telefono_user; Type: INDEX; Schema: currency; Owner: -
--

CREATE UNIQUE INDEX IF NOT EXISTS pago_movil_unico_telefono_user ON currency.pago_movil USING btree (id_user, telefono) WHERE (activo = true);


--
-- TOC entry 5116 (class 1259 OID 254097)
-- Name: operadora_borrado_idx; Type: INDEX; Schema: currency; Owner: -
--

CREATE UNIQUE INDEX IF NOT EXISTS operadora_borrado_idx ON currency.tarifas_operadoras USING btree (operadora) WHERE (borrado = false);


--
-- TOC entry 5034 (class 1259 OID 229502)
-- Name: idx_historial_moviment_date; Type: INDEX; Schema: inventario; Owner: -
--

CREATE INDEX IF NOT EXISTS idx_historial_moviment_date ON inventario.historial USING btree (id_movimiento, fecha_hora DESC);


--
-- TOC entry 5115 (class 2606 OID 99922)
-- Name: refreh_token refreh_token_id_usuario_fkey; Type: FK CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.refreh_token'::regclass
          AND conname = 'refreh_token_id_usuario_fkey'
    ) THEN
        ALTER TABLE ONLY autenticacion.refreh_token
            ADD CONSTRAINT refreh_token_id_usuario_fkey FOREIGN KEY (id_usuario) REFERENCES autenticacion.usuarios(id_usuario) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5114 (class 2606 OID 99927)
-- Name: usuarios usuarios_rol_fkey; Type: FK CONSTRAINT; Schema: autenticacion; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'autenticacion.usuarios'::regclass
          AND conname = 'usuarios_rol_fkey'
    ) THEN
        ALTER TABLE ONLY autenticacion.usuarios
            ADD CONSTRAINT usuarios_rol_fkey FOREIGN KEY (rol) REFERENCES autenticacion.roles(id_rol) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5134 (class 2606 OID 100052)
-- Name: pago_movil pago_movil_id_banco_fkey; Type: FK CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.pago_movil'::regclass
          AND conname = 'pago_movil_id_banco_fkey'
    ) THEN
        ALTER TABLE ONLY currency.pago_movil
            ADD CONSTRAINT pago_movil_id_banco_fkey FOREIGN KEY (id_banco) REFERENCES currency.bancos(id_banco) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5135 (class 2606 OID 100057)
-- Name: pago_movil pago_movil_id_user_fkey; Type: FK CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.pago_movil'::regclass
          AND conname = 'pago_movil_id_user_fkey'
    ) THEN
        ALTER TABLE ONLY currency.pago_movil
            ADD CONSTRAINT pago_movil_id_user_fkey FOREIGN KEY (id_user) REFERENCES autenticacion.usuarios(id_usuario) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5136 (class 2606 OID 221317)
-- Name: pago_movil pago_movil_tipo_tipoPago_id; Type: FK CONSTRAINT; Schema: currency; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'currency.pago_movil'::regclass
          AND conname = 'pago_movil_tipo_tipoPago_id'
    ) THEN
        ALTER TABLE ONLY currency.pago_movil
            ADD CONSTRAINT "pago_movil_tipo_tipoPago_id" FOREIGN KEY (tipo) REFERENCES currency.tipo_pago(id_tipo) NOT VALID;
    END IF;
END $$;


--
-- TOC entry 5137 (class 2606 OID 100042)
-- Name: cuentas_por_cobrar cuentas_por_cobrar_estado_cuenta_fkey; Type: FK CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.cuentas_por_cobrar'::regclass
          AND conname = 'cuentas_por_cobrar_estado_cuenta_fkey'
    ) THEN
        ALTER TABLE ONLY deudores.cuentas_por_cobrar
            ADD CONSTRAINT cuentas_por_cobrar_estado_cuenta_fkey FOREIGN KEY (estado_cuenta) REFERENCES deudores.estado_cuenta(id_estado) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5138 (class 2606 OID 100012)
-- Name: cuentas_por_cobrar cuentas_por_cobrar_id_cliente_fkey; Type: FK CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.cuentas_por_cobrar'::regclass
          AND conname = 'cuentas_por_cobrar_id_cliente_fkey'
    ) THEN
        ALTER TABLE ONLY deudores.cuentas_por_cobrar
            ADD CONSTRAINT cuentas_por_cobrar_id_cliente_fkey FOREIGN KEY (id_cliente) REFERENCES deudores.clientes(id_cliente) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5139 (class 2606 OID 100037)
-- Name: cuentas_por_cobrar cuentas_por_cobrar_id_venta_final_fkey; Type: FK CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.cuentas_por_cobrar'::regclass
          AND conname = 'cuentas_por_cobrar_id_venta_final_fkey'
    ) THEN
        ALTER TABLE ONLY deudores.cuentas_por_cobrar
            ADD CONSTRAINT cuentas_por_cobrar_id_venta_final_fkey FOREIGN KEY (id_venta_final) REFERENCES ventas.historial_ventas(id_venta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5142 (class 2606 OID 100022)
-- Name: historial_fiado historial_fiado_id_cuenta_fkey; Type: FK CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.historial_fiado'::regclass
          AND conname = 'historial_fiado_id_cuenta_fkey'
    ) THEN
        ALTER TABLE ONLY deudores.historial_fiado
            ADD CONSTRAINT historial_fiado_id_cuenta_fkey FOREIGN KEY (id_cuenta) REFERENCES deudores.cuentas_por_cobrar(id_cuenta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5143 (class 2606 OID 100027)
-- Name: historial_pagos historial_pagos_id_cuenta_fkey; Type: FK CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.historial_pagos'::regclass
          AND conname = 'historial_pagos_id_cuenta_fkey'
    ) THEN
        ALTER TABLE ONLY deudores.historial_pagos
            ADD CONSTRAINT historial_pagos_id_cuenta_fkey FOREIGN KEY (id_cuenta) REFERENCES deudores.cuentas_por_cobrar(id_cuenta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5140 (class 2606 OID 100017)
-- Name: productos_fiados productos_fiados_id_cuenta_fkey; Type: FK CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.productos_fiados'::regclass
          AND conname = 'productos_fiados_id_cuenta_fkey'
    ) THEN
        ALTER TABLE ONLY deudores.productos_fiados
            ADD CONSTRAINT productos_fiados_id_cuenta_fkey FOREIGN KEY (id_cuenta) REFERENCES deudores.historial_fiado(id_fiado) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5141 (class 2606 OID 100032)
-- Name: productos_fiados productos_fiados_id_producto_fkey; Type: FK CONSTRAINT; Schema: deudores; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'deudores.productos_fiados'::regclass
          AND conname = 'productos_fiados_id_producto_fkey'
    ) THEN
        ALTER TABLE ONLY deudores.productos_fiados
            ADD CONSTRAINT productos_fiados_id_producto_fkey FOREIGN KEY (id_producto) REFERENCES inventario.productos(id_product) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5119 (class 2606 OID 99947)
-- Name: historial historial_id_movimiento_fkey; Type: FK CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.historial'::regclass
          AND conname = 'historial_id_movimiento_fkey'
    ) THEN
        ALTER TABLE ONLY inventario.historial
            ADD CONSTRAINT historial_id_movimiento_fkey FOREIGN KEY (id_movimiento) REFERENCES inventario.movimientos(id_movimiento) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5120 (class 2606 OID 99942)
-- Name: historial historial_id_producto_fkey; Type: FK CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.historial'::regclass
          AND conname = 'historial_id_producto_fkey'
    ) THEN
        ALTER TABLE ONLY inventario.historial
            ADD CONSTRAINT historial_id_producto_fkey FOREIGN KEY (id_producto) REFERENCES inventario.productos(id_product) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5121 (class 2606 OID 100047)
-- Name: historial historial_id_usuario_fkey; Type: FK CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.historial'::regclass
          AND conname = 'historial_id_usuario_fkey'
    ) THEN
        ALTER TABLE ONLY inventario.historial
            ADD CONSTRAINT historial_id_usuario_fkey FOREIGN KEY (id_usuario) REFERENCES autenticacion.usuarios(id_usuario) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5116 (class 2606 OID 99932)
-- Name: productos productos_id_categoria_fkey; Type: FK CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.productos'::regclass
          AND conname = 'productos_id_categoria_fkey'
    ) THEN
        ALTER TABLE ONLY inventario.productos
            ADD CONSTRAINT productos_id_categoria_fkey FOREIGN KEY (id_categoria) REFERENCES inventario.categorias(id_categoria) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5117 (class 2606 OID 213117)
-- Name: productos productos_id_iva_fkey; Type: FK CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.productos'::regclass
          AND conname = 'productos_id_iva_fkey'
    ) THEN
        ALTER TABLE ONLY inventario.productos
            ADD CONSTRAINT productos_id_iva_fkey FOREIGN KEY (iva) REFERENCES inventario.alicuota(id) NOT VALID;
    END IF;
END $$;


--
-- TOC entry 5118 (class 2606 OID 99937)
-- Name: productos productos_id_medida_fkey; Type: FK CONSTRAINT; Schema: inventario; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'inventario.productos'::regclass
          AND conname = 'productos_id_medida_fkey'
    ) THEN
        ALTER TABLE ONLY inventario.productos
            ADD CONSTRAINT productos_id_medida_fkey FOREIGN KEY (id_medida) REFERENCES inventario.medidas(id_medida) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5128 (class 2606 OID 99972)
-- Name: Recarga_telefonica Recarga_telefonica_id_venta_historial_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas."Recarga_telefonica"'::regclass
          AND conname = 'Recarga_telefonica_id_venta_historial_fkey'
    ) THEN
        ALTER TABLE ONLY ventas."Recarga_telefonica"
            ADD CONSTRAINT "Recarga_telefonica_id_venta_historial_fkey" FOREIGN KEY (id_venta_historial) REFERENCES ventas.historial_ventas(id_venta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5127 (class 2606 OID 99967)
-- Name: avances avances_id_venta_historial_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.avances'::regclass
          AND conname = 'avances_id_venta_historial_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.avances
            ADD CONSTRAINT avances_id_venta_historial_fkey FOREIGN KEY (id_venta_historial) REFERENCES ventas.historial_ventas(id_venta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5131 (class 2606 OID 100007)
-- Name: devolucion devolucion_id_producto_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.devolucion'::regclass
          AND conname = 'devolucion_id_producto_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.devolucion
            ADD CONSTRAINT devolucion_id_producto_fkey FOREIGN KEY (id_producto) REFERENCES inventario.productos(id_product) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5132 (class 2606 OID 99982)
-- Name: devolucion devolucion_id_venta_historial_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.devolucion'::regclass
          AND conname = 'devolucion_id_venta_historial_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.devolucion
            ADD CONSTRAINT devolucion_id_venta_historial_fkey FOREIGN KEY (id_venta_historial) REFERENCES ventas.historial_ventas(id_venta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5133 (class 2606 OID 99992)
-- Name: devolucion devolucion_motivo_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.devolucion'::regclass
          AND conname = 'devolucion_motivo_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.devolucion
            ADD CONSTRAINT devolucion_motivo_fkey FOREIGN KEY (motivo) REFERENCES ventas.motivos_devolucion(id_motivo) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5122 (class 2606 OID 99952)
-- Name: historial_ventas historial_ventas_id_metodo_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.historial_ventas'::regclass
          AND conname = 'historial_ventas_id_metodo_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.historial_ventas
            ADD CONSTRAINT historial_ventas_id_metodo_fkey FOREIGN KEY (id_metodo) REFERENCES ventas.movimiento_caja(id_movimiento) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5130 (class 2606 OID 100002)
-- Name: ofertas ofertas_id_producto_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.ofertas'::regclass
          AND conname = 'ofertas_id_producto_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.ofertas
            ADD CONSTRAINT ofertas_id_producto_fkey FOREIGN KEY (id_producto) REFERENCES inventario.productos(id_product) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5125 (class 2606 OID 99977)
-- Name: ofertas_vendidas ofertas_vendidas_id_oferta_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.ofertas_vendidas'::regclass
          AND conname = 'ofertas_vendidas_id_oferta_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.ofertas_vendidas
            ADD CONSTRAINT ofertas_vendidas_id_oferta_fkey FOREIGN KEY (id_oferta) REFERENCES ventas.ofertas(id_oferta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5126 (class 2606 OID 99987)
-- Name: ofertas_vendidas ofertas_vendidas_id_venta_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.ofertas_vendidas'::regclass
          AND conname = 'ofertas_vendidas_id_venta_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.ofertas_vendidas
            ADD CONSTRAINT ofertas_vendidas_id_venta_fkey FOREIGN KEY (id_venta) REFERENCES ventas.historial_ventas(id_venta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5129 (class 2606 OID 99957)
-- Name: pago_detalles pago_detalles_id_venta_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.pago_detalles'::regclass
          AND conname = 'pago_detalles_id_venta_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.pago_detalles
            ADD CONSTRAINT pago_detalles_id_venta_fkey FOREIGN KEY (id_venta) REFERENCES ventas.historial_ventas(id_venta) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5123 (class 2606 OID 99997)
-- Name: productos_vendidos productos_vendidos_id_producto_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.productos_vendidos'::regclass
          AND conname = 'productos_vendidos_id_producto_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.productos_vendidos
            ADD CONSTRAINT productos_vendidos_id_producto_fkey FOREIGN KEY (id_producto) REFERENCES inventario.productos(id_product) DEFERRABLE;
    END IF;
END $$;


--
-- TOC entry 5124 (class 2606 OID 99962)
-- Name: productos_vendidos productos_vendidos_id_venta_historial_fkey; Type: FK CONSTRAINT; Schema: ventas; Owner: -
--

DO $$
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint
        WHERE conrelid = 'ventas.productos_vendidos'::regclass
          AND conname = 'productos_vendidos_id_venta_historial_fkey'
    ) THEN
        ALTER TABLE ONLY ventas.productos_vendidos
            ADD CONSTRAINT productos_vendidos_id_venta_historial_fkey FOREIGN KEY (id_venta_historial) REFERENCES ventas.historial_ventas(id_venta) DEFERRABLE;
    END IF;
END $$;


--
-- SEEDS
--

INSERT INTO autenticacion.roles (id_rol_visual, nombre_rol)
SELECT v.id_rol_visual, v.nombre_rol
FROM (VALUES
    ('5a5316d3-106f-48fe-a474-8646156cbff2', 'Administrador'),
    ('eb00c434-4d83-4d05-9a31-8842e864e46e', 'Trabajador')
) AS v(id_rol_visual, nombre_rol)
WHERE NOT EXISTS (
    SELECT 1 FROM autenticacion.roles r WHERE r.id_rol_visual = v.id_rol_visual
);


INSERT INTO currency.tipo_pago (tipo)
SELECT v.tipo
FROM (VALUES
    ('Personal'),
    ('Comercio')
) AS v(tipo)
WHERE NOT EXISTS (
    SELECT 1 FROM currency.tipo_pago t WHERE t.tipo = v.tipo
);


INSERT INTO inventario.alicuota (id_vista, iva)
SELECT v.id_vista, v.iva
FROM (VALUES
    ('e31ce108-6672-4a70-86bf-dda190ea562a', 0),
    ('ace5d92a-a9e5-4992-a244-4e6e2ee94f6e', 8),
    ('825ebf63-9f93-4192-90ea-6a056e0f11d7', 16)
) AS v(id_vista, iva)
WHERE NOT EXISTS (
    SELECT 1 FROM inventario.alicuota a WHERE a.id_vista = v.id_vista
);


INSERT INTO inventario.billete_minimo (id_billete_visual, billete)
SELECT v.id_billete_visual, v.billete
FROM (VALUES
    ('58e0dbe0-8aad-469a-8ef0-d8635e9d60da', 10.00)
) AS v(id_billete_visual, billete)
WHERE NOT EXISTS (
    SELECT 1 FROM inventario.billete_minimo b WHERE b.id_billete_visual = v.id_billete_visual
);


INSERT INTO inventario.categorias (id_categoria_visual, nombre, fecha_creacion, borrado)
SELECT v.id_categoria_visual, v.nombre, v.fecha_creacion, v.borrado
FROM (VALUES
    ('91418339-891c-48e7-891b-aca5929d3946', 'Bebidas', '2026-08-08 20:09:19.525551'::timestamp, false),
    ('34e2a9fe-44ba-4ed9-8422-cb610d68406d', 'Snacks y Golosinas', '2026-08-08 20:09:19.525551'::timestamp, false),
    ('b9c5a916-ce8e-4f22-98e2-fc573aea0868', 'Aseo Personal', '2026-08-08 20:09:19.525551'::timestamp, false),
    ('98c0e2ff-5783-4d1a-b433-245d2b4cc3df', 'Limpieza del Hogar', '2026-08-08 20:09:19.525551'::timestamp, false),
    ('e5230d57-32da-446b-9ef9-6f690a51e25d', 'Víveres', '2026-08-08 20:33:10.799071'::timestamp, false),
    ('107913ce-6ef2-4096-9970-98a1e2f8397e', 'Maquillaje y Perfumes', '2026-08-22 16:33:57.714732'::timestamp, false)
) AS v(id_categoria_visual, nombre, fecha_creacion, borrado)
WHERE NOT EXISTS (
    SELECT 1 FROM inventario.categorias c WHERE c.id_categoria_visual = v.id_categoria_visual
);


INSERT INTO inventario.medidas (id_medida_visual, nombre, fecha_creacion, borrado, abreviatura, codigo_estandar)
SELECT v.id_medida_visual, v.nombre, v.fecha_creacion, v.borrado, v.abreviatura, v.codigo_estandar
FROM (VALUES
    ('e4d95882-9a51-4f29-8f84-ee47f6bca94a', 'Unidad', '2026-08-08 20:17:52.474895'::timestamp, false, 'und', 'UN'),
    ('722e6619-0d75-4b70-9da2-f99b6ba86659', 'Kilogramo', '2026-08-08 20:17:52.474895'::timestamp, false, 'Kg', 'KG'),
    ('1c3e9284-af33-4163-892d-42ba11f85438', 'Gramo', '2026-08-08 20:17:52.474895'::timestamp, false, 'g', 'GR'),
    ('64abac10-6634-46f1-89cd-98d0b6f325f0', 'Litro', '2026-08-08 20:17:52.474895'::timestamp, false, 'lt', 'LT'),
    ('87c4cf3b-947a-41d4-994d-966d032356e0', 'Paquete', '2026-08-08 20:17:52.474895'::timestamp, false, 'paq', 'PAQ'),
    ('4271e2f6-405c-4ab5-916c-d9a3b7b5ece8', 'Medio Kilogramo', '2026-08-22 16:51:39.76973'::timestamp, false, '1/2 kg', 'KG'),
    ('8011bdde-3ec4-4697-9761-62309e85afee', 'Centimetro', '2026-10-30 18:15:10.243963'::timestamp, false, 'cm', 'CMT')
) AS v(id_medida_visual, nombre, fecha_creacion, borrado, abreviatura, codigo_estandar)
WHERE NOT EXISTS (
    SELECT 1 FROM inventario.medidas m WHERE m.id_medida_visual = v.id_medida_visual
);


INSERT INTO inventario.movimientos (id_visual, nombre)
SELECT v.id_visual, v.nombre
FROM (VALUES
    ('e7a95df6-f3a6-4aa6-8310-95fdf91db7f4', 'Entrada'),
    ('e7c963c1-e8d4-4109-b2a6-f5e40e57e611', 'Salida'),
    ('a357571a-1c09-45af-ae14-d0df97530f10', 'Devolución de Cliente'),
    ('d00adc57-c07b-4d5f-8cd9-d6446933b9b2', 'Devolución a Proveedor'),
    ('0bbe527c-57c8-4fb7-85e0-79cc3a312b89', 'Ajuste Positivo'),
    ('96c97566-1f45-4f02-a09f-2d9646500f21', 'Ajuste Negativo / Merma'),
    ('57a0aa74-c5d1-4039-9dcf-ed745c8b975a', 'Entrada nuevo producto')
) AS v(id_visual, nombre)
WHERE NOT EXISTS (
    SELECT 1 FROM inventario.movimientos m WHERE m.id_visual = v.id_visual
);

INSERT INTO ventas.movimiento_caja (nombre)
SELECT v.nombre
FROM (VALUES
    ('Efectivo'),
    ('Divisa'),
    ('Pago Móvil'),
    ('Punto de venta'),
    ('Transferencia')
) AS v(nombre)
WHERE NOT EXISTS (
    SELECT 1 FROM ventas.movimiento_caja m WHERE m.nombre = v.nombre
);


-- Completed on 2026-12-10 18:47:55

--
-- PostgreSQL database dump complete
--

